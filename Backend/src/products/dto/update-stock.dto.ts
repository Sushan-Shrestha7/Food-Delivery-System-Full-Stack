import { IsIn, IsInt } from "class-validator";

export class UpdateStockDto {
  @IsInt()
  @IsIn([-1, 1])
  change: number;
}
