import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepo: Repository<Categoria>,
  ) {}

  async listar() {
    return this.categoriaRepo.find({
      where: { activo: true },
      order: { nombre: 'ASC' },
    });
  }

  async crear(dto: CreateCategoriaDto) {
    const existe = await this.categoriaRepo.findOne({
      where: { nombre: dto.nombre },
    });

    if (existe) {
      throw new BadRequestException('La categoría ya existe');
    }

    const categoria = this.categoriaRepo.create(dto);
    return this.categoriaRepo.save(categoria);
  }

  async editar(id: number, dto: UpdateCategoriaDto) {
    const categoria = await this.categoriaRepo.findOne({
      where: { idCategoria: id },
    });

    if (!categoria) {
      throw new NotFoundException('Categoría no encontrada');
    }

    if (dto.nombre && dto.nombre !== categoria.nombre) {
      const existe = await this.categoriaRepo.findOne({
        where: { nombre: dto.nombre },
      });

      if (existe) {
        throw new BadRequestException('El nombre de categoría ya existe');
      }
    }

    Object.assign(categoria, dto);
    return this.categoriaRepo.save(categoria);
  }

  async eliminar(id: number) {
    const categoria = await this.categoriaRepo.findOne({
      where: { idCategoria: id },
    });

    if (!categoria) {
      throw new NotFoundException('Categoría no encontrada');
    }

    categoria.activo = false;
    return this.categoriaRepo.save(categoria);
  }
}
