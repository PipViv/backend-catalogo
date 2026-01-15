import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { Categoria } from '../categorias/entities/categoria.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ProductosQueryDto } from './dto/productos-query.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepo: Repository<Producto>,
    @InjectRepository(Categoria)
    private readonly categoriaRepo: Repository<Categoria>,
  ) { }

  async listar(query: ProductosQueryDto) {
    const {
      page,
      pageSize,
      search,
      idCategoria,
      precioMin,
      precioMax,
      activo,
      sortBy = 'fechaCreacion',
      sortDir = 'desc',
    } = query;

    const qb = this.productoRepo
      .createQueryBuilder('p')
      .leftJoinAndSelect('p.categoria', 'c');

    if (search) {
      qb.andWhere('p.nombre LIKE :search', { search: `%${search}%` });
    }

    if (idCategoria) {
      qb.andWhere('p.idCategoria = :idCategoria', { idCategoria });
    }

    if (precioMin !== undefined) {
      qb.andWhere('p.precio >= :precioMin', { precioMin });
    }

    if (precioMax !== undefined) {
      qb.andWhere('p.precio <= :precioMax', { precioMax });
    }

    if (activo !== undefined) {
      qb.andWhere('p.activo = :activo', { activo: activo === 'true' });
    }

    qb.orderBy(`p.${sortBy}`, sortDir.toUpperCase() as 'ASC' | 'DESC')
      .skip((page - 1) * pageSize)
      .take(pageSize);

    const [items, total] = await qb.getManyAndCount();

    return {
      items,
      total,
      page,
      pageSize,
    };
  }

  async obtener(id: number) {
    const producto = await this.productoRepo.findOne({
      where: { idProducto: id },
      relations: ['categoria'],
    });

    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }

    return producto;
  }

  async crear(dto: CreateProductoDto) {
    const categoria = await this.categoriaRepo.findOne({
      where: { idCategoria: dto.idCategoria, activo: true },
    });

    if (!categoria) {
      throw new BadRequestException('Categoría inválida');
    }

    const producto = this.productoRepo.create(dto);
    return this.productoRepo.save(producto);
  }

  async editar(id: number, dto: UpdateProductoDto) {
    const producto = await this.productoRepo.findOne({
      where: { idProducto: id },
    });

    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }

    Object.assign(producto, dto);
    return this.productoRepo.save(producto);
  }

  async eliminar(id: number) {
    const producto = await this.productoRepo.findOne({
      where: { idProducto: id },
    });

    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }

    producto.activo = false;
    return this.productoRepo.save(producto);
  }

  async crearMasivo(productos: CreateProductoDto[]) {
    const creados: Producto[] = [];
    const errores: {
      producto: CreateProductoDto;
      error: string;
    }[] = [];

    for (const producto of productos) {
      try {
        const categoria = await this.categoriaRepo.findOne({
          where: { idCategoria: producto.idCategoria, activo: true },
        });

        if (!categoria) {
          throw new Error('Categoría inválida');
        }

        const entity = this.productoRepo.create(producto);
        const saved = await this.productoRepo.save(entity);
        creados.push(saved);
      } catch (error) {
        errores.push({
          producto,
          error: error.message,
        });
      }
    }

    return {
      total: productos.length,
      creados: creados.length,
      errores: errores.length,
      data: {
        creados,
        errores,
      },
    };
  }

}
