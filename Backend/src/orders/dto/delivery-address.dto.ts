import { IsOptional, IsString } from "class-validator";

export class DeliveryAddressDto {
  @IsString()
  line1: string;

  @IsOptional()
  @IsString()
  line2?: string;

  @IsString()
  city: string;

  @IsOptional()
  @IsString()
  state?: string;

  @IsOptional()
  @IsString()
  postalCode?: string;

  @IsString()
  country: string;

  @IsString()
  phone: string;

  @IsOptional()
  @IsString()
  landmark?: string;
}
