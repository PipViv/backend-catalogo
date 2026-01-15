import { IsOptional, IsNumber, IsPositive, IsString, IsInt, Min, IsBoolean } from 'class-validator';

export class UpdateProductoDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsString()
  sku?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  precio?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  stock?: number;

  @IsOptional()
  @IsInt()
  idCategoria?: number;

  @IsOptional()
  @IsBoolean()
  activo?: boolean;
}
