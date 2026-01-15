import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import { Categoria } from '../../categorias/entities/categoria.entity';

@Entity('Productos')
@Index('UQ_Productos_Sku', ['sku'], { unique: true, where: 'Sku IS NOT NULL' })
export class Producto {
  @PrimaryGeneratedColumn()
  idProducto: number;

  @Column()
  idCategoria: number;

  @ManyToOne(() => Categoria)
  @JoinColumn({ name: 'idCategoria' })
  categoria: Categoria;

  @Column({ type: 'nvarchar', length: 150 })
  nombre: string;

  @Column({ type: 'nvarchar', length: 250, nullable: true })
  descripcion?: string;

  @Column({ type: 'nvarchar', length: 50, nullable: true })
  sku?: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  precio: number;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @Column({ type: 'bit', default: true })
  activo: boolean;

  @CreateDateColumn({ type: 'datetime2' })
  fechaCreacion: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  fechaModificacion: Date;
}
