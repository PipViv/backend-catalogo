import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Query,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ProductosQueryDto } from './dto/productos-query.dto';
import { ProductosMasivoDto } from './dto/productos-masivo.dto';

@Controller('productos')
export class ProductosController {
  constructor(private readonly service: ProductosService) {}

  @Get()
  listar(@Query() query: ProductosQueryDto) {
    return this.service.listar(query);
  }

  @Get(':id')
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.service.obtener(id);
  }

  @Post('/productosMasivo')
  async crearMasivo(@Body() dto: ProductosMasivoDto) {
    return this.service.crearMasivo(dto.productos);
  }
  
  @Post()
  crear(@Body() dto: CreateProductoDto) {
    return this.service.crear(dto);
  }

  @Put(':id')
  editar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProductoDto,
  ) {
    return this.service.editar(id, dto);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.service.eliminar(id);
  }
}
