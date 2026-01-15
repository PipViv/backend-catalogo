import { IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateProductoDto } from './create-producto.dto';

export class ProductosMasivoDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateProductoDto)
  productos: CreateProductoDto[];
}
