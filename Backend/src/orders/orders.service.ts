import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DataSource, Repository } from "typeorm";
import { Order, OrderStatus, PaymentStatus, PaymentMethod } from "./entities/order.entity";
import { OrderItem } from "./entities/order-item.entity";
import { Cart } from "../cart/entities/cart.entity";
import { CartItem } from "../cart/entities/cart-item.entity";
import { Product } from "../products/entities/product.entity";
import { User } from "../users/entities/user.entity";
import { PlaceOrderDto } from "./dto/place-order.dto";

const FLAT_DELIVERY_FEE = 50;

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    private readonly dataSource: DataSource,
  ) { }

  async placeOrder(userId: string, dto: PlaceOrderDto) {
    return this.dataSource.transaction(async (manager) => {
      const cart = await manager.findOne(Cart, {
        where: { userId },
        relations: { items: { product: true } },
      });

      if (!cart || cart.items.length === 0) {
        throw new BadRequestException("Cart is empty, nothing to order");
      }

      const orderItems: OrderItem[] = [];
      let itemsTotal = 0;

      for (const cartItem of [...cart.items].sort(
        (a, b) => a.productId - b.productId,
      )) {
        const product = await manager.findOne(Product, {
          where: { id: cartItem.productId },
          lock: { mode: "pessimistic_write" },
        });

        if (!product) {
          throw new BadRequestException(
            `Product ${cartItem.productId} no longer exists`,
          );
        }
        if (product.stock < cartItem.quantity) {
          throw new BadRequestException(
            `Insufficient stock for ${product.name}`,
          );
        }

        const orderItem = manager.create(OrderItem, {
          product,
          productId: product.id,
          name: product.name,
          quantity: cartItem.quantity,
          price: cartItem.priceAtAdd,
        });
        orderItems.push(orderItem);

        itemsTotal += Number(cartItem.priceAtAdd) * cartItem.quantity;

        product.stock -= cartItem.quantity;
        await manager.save(Product, product);
      }

      const totalAmount = itemsTotal + FLAT_DELIVERY_FEE;

      const order = manager.create(Order, {
        userId,
        items: orderItems,
        deliveryAddress: dto.deliveryAddress,
        itemsTotal,
        deliveryFee: FLAT_DELIVERY_FEE,
        totalAmount,
        paymentMethod: dto.paymentMethod,
        status: OrderStatus.PLACED,
      });
      const savedOrder = await manager.save(Order, order);

      await manager.remove(CartItem, cart.items);

      await this.updateUserSavedAddress(manager, userId, dto.deliveryAddress);

      return { message: "Order placed successfully", order: savedOrder };
    });
  }

  async placeOrderFromVerifiedPayment(
    userId: string,
    dto: PlaceOrderDto,
    transactionCode: string,
  ) {
    return this.dataSource.transaction(async (manager) => {
      const cart = await manager.findOne(Cart, {
        where: { userId },
        relations: { items: { product: true } },
      });

      if (!cart || cart.items.length === 0) {
        throw new BadRequestException("Cart is empty, nothing to order");
      }

      const orderItems: OrderItem[] = [];
      let itemsTotal = 0;

      for (const cartItem of [...cart.items].sort(
        (a, b) => a.productId - b.productId,
      )) {
        const product = await manager.findOne(Product, {
          where: { id: cartItem.productId },
          lock: { mode: "pessimistic_write" },
        });

        if (!product) {
          throw new BadRequestException(
            `Product ${cartItem.productId} no longer exists`,
          );
        }
        if (product.stock < cartItem.quantity) {
          throw new BadRequestException(
            `Insufficient stock for ${product.name}`,
          );
        }

        const orderItem = manager.create(OrderItem, {
          product,
          productId: product.id,
          name: product.name,
          quantity: cartItem.quantity,
          price: cartItem.priceAtAdd,
        });
        orderItems.push(orderItem);

        itemsTotal += Number(cartItem.priceAtAdd) * cartItem.quantity;

        product.stock -= cartItem.quantity;
        await manager.save(Product, product);
      }

      const totalAmount = itemsTotal + FLAT_DELIVERY_FEE;

      const order = manager.create(Order, {
        userId,
        items: orderItems,
        deliveryAddress: dto.deliveryAddress,
        itemsTotal,
        deliveryFee: FLAT_DELIVERY_FEE,
        totalAmount,
        paymentMethod: dto.paymentMethod,
        status: OrderStatus.PLACED,
        transactionCode,
        paymentStatus: PaymentStatus.PAID,
      });
      const savedOrder = await manager.save(Order, order);

      await manager.remove(CartItem, cart.items);

      await this.updateUserSavedAddress(manager, userId, dto.deliveryAddress);

      return { message: "Order placed successfully", order: savedOrder };
    });
  }

  private async updateUserSavedAddress(
    manager: any,
    userId: string,
    address: any,
  ) {
    try {
      const user = await manager.findOne(User, { where: { id: userId } });
      if (user) {
        const existing: any[] = Array.isArray(user.addresses)
          ? user.addresses
          : [];
        const filtered = existing.filter(
          (a) =>
            !(
              a.line1?.toLowerCase() === address.line1?.toLowerCase() &&
              a.city?.toLowerCase() === address.city?.toLowerCase() &&
              a.phone === address.phone
            ),
        );
        user.addresses = [address, ...filtered].slice(0, 5);
        await manager.save(User, user);
      }
    } catch (err) {
      // Don't fail the order if address persistence has an issue
      console.warn("Could not persist address to user profile:", err);
    }
  }

  async getLastAddress(userId: string) {
    const user = await this.dataSource
      .getRepository(User)
      .findOne({ where: { id: userId } });
    if (user && Array.isArray(user.addresses) && user.addresses.length > 0) {
      return { address: user.addresses[0], source: "saved" };
    }

    const lastOrder = await this.ordersRepository.findOne({
      where: { userId },
      order: { placedAt: "DESC" },
    });
    if (lastOrder && lastOrder.deliveryAddress) {
      return { address: lastOrder.deliveryAddress, source: "last_order" };
    }

    return { address: null, source: "none" };
  }

  findAllForUser(userId: string) {
    return this.ordersRepository.find({
      where: { userId },
      order: { placedAt: "DESC" },
    });
  }

  async findOneForUser(userId: string, id: string) {
    const order = await this.ordersRepository.findOne({
      where: { id, userId },
    });
    if (!order) {
      throw new NotFoundException("Order not found");
    }
    return order;
  }

  async cancelOrder(userId: string, id: string, reason?: string) {
    return this.dataSource.transaction(async (manager) => {
      const order = await manager
        .createQueryBuilder(Order, "order")
        .setLock("pessimistic_write")
        .where("order.id = :id AND order.userId = :userId", { id, userId })
        .getOne();
      if (!order) {
        throw new NotFoundException("Order not found");
      }
      order.items = await manager.find(OrderItem, {
        where: { order: { id: order.id } },
      });
      if (
        ![
          OrderStatus.PLACED,
          OrderStatus.CONFIRMED,
        ].includes(order.status)
      ) {
        throw new BadRequestException(
          `Order cannot be cancelled once ${order.status}`,
        );
      }

      const CANCEL_TIME_LIMIT_MINUTES = 1;
      const orderAgeMinutes = (new Date().getTime() - order.placedAt.getTime()) / (1000 * 60);
      if (orderAgeMinutes > CANCEL_TIME_LIMIT_MINUTES) {
        throw new BadRequestException(
          `Orders can only be cancelled within 60 seconds of being placed.`
        );
      }

      order.status = OrderStatus.CANCELLED;
      if (reason) {
        order.cancellationReason = reason;
      }

      if (
        order.paymentMethod !== PaymentMethod.COD &&
        order.paymentStatus === PaymentStatus.PAID
      ) {
        order.paymentStatus = PaymentStatus.REFUNDED;
      }

      await manager.save(Order, order);

      for (const item of order.items) {
        if (item.productId) {
          await manager.increment(
            Product,
            { id: item.productId },
            "stock",
            item.quantity,
          );
        }
      }

      return { message: "Order cancelled", order };
    });
  }
}
