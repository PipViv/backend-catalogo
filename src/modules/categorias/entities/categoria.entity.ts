import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('Categorias')
@Index('UQ_Categorias_Nombre', ['nombre'], { unique: true })
export class Categoria {
  @PrimaryGeneratedColumn()
  idCategoria: number;

  @Column({ type: 'nvarchar', length: 100 })
  nombre: string;

  @Column({ type: 'nvarchar', length: 250, nullable: true })
  descripcion?: string;

  @Column({ type: 'bit', default: true })
  activo: boolean;

  @CreateDateColumn({ type: 'datetime2' })
  fechaCreacion: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  fechaModificacion: Date;
}
