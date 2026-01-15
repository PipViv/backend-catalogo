import { IsOptional, IsInt, Min, IsString, IsBooleanString } from 'class-validator';
import { Type } from 'class-transformer';

export class ProductosQueryDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  pageSize: number = 10;

  @IsOptional()
  @IsString()
  search?: string;

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  idCategoria?: number;

  @Type(() => Number)
  @IsOptional()
  precioMin?: number;
  
  @Type(() => Number)
  @IsOptional()
  precioMax?: number;

  @IsOptional()
  @IsBooleanString()
  activo?: string;

  @IsOptional()
  sortBy?: 'nombre' | 'precio' | 'fechaCreacion';

  @IsOptional()
  sortDir?: 'asc' | 'desc';
}
