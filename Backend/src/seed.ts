import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { getRepositoryToken } from "@nestjs/typeorm";
import { Product } from "./products/entities/product.entity";

const products = [
  {
    name: "Fried Potato",
    imageUrl: "fried potato.jpg",
    price: 150,
    category: "Rice",
    description:
      "Crispy fried potatoes seasoned with traditional Nepali spices.",
  },
  {
    name: "Pork Meat",
    imageUrl: "pork meat.jpg",
    price: 350,
    category: "Meat",
    description:
      "Tender pork meat cooked with authentic Nepali spices, garlic, and herbs.",
  },
  {
    name: "Fried Rice",
    imageUrl: "fried rice.jpg",
    price: 180,
    category: "Rice",
    description:
      "Delicious stir-fried rice mixed with fresh vegetables and flavorful seasonings.",
  },
  {
    name: "Sel Roti",
    imageUrl: "sel roti.jpg",
    price: 50,
    category: "Nepali Food",
    description:
      "Traditional Nepali rice bread with a crispy outside and soft, sweet inside.",
  },
  {
    name: "Fried Chicken",
    imageUrl: "fried chicken.jpg",
    price: 300,
    category: "Meat",
    description:
      "Juicy chicken pieces fried until golden and crispy with delicious Nepali spices.",
  },
  {
    name: "Sakuwa",
    imageUrl: "sakuwa.jpg",
    price: 350,
    category: "Meat",
    description:
      "Traditional Nepali-style marinated meat grilled to perfection with a smoky and spicy flavor.",
  },
];

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const productRepo = app.get(getRepositoryToken(Product));

  try {
    await productRepo.clear();
  } catch (err) {
    console.warn(
      "productRepo.clear() failed (likely a foreign key constraint from existing orders). " +
        "Falling back to delete-all instead.",
    );

    await productRepo.createQueryBuilder().delete().from(Product).execute();
  }

  for (const p of products) {
    await productRepo.save(
      productRepo.create({
        ...p,
        stock: 50,
      }),
    );
  }

  console.log(`Seeded ${products.length} products.`);
  await app.close();
}

seed();
