import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { Resume } from './resume.entity';

@Entity('themes')
@Index(['key'], { unique: true })
@Index(['isActive'])
export class Theme {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 40, unique: true })
  key!: string;

  @Column({ type: 'varchar', length: 60 })
  name!: string;

  @Column({ type: 'varchar', length: 16 })
  primaryColor!: string;

  @Column({ type: 'varchar', length: 16 })
  accentColor!: string;

  @Column({ type: 'varchar', length: 16 })
  backgroundColor!: string;

  @Column({ type: 'boolean', default: true })
  isActive!: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt!: Date;

  @OneToMany(() => Resume, (resume) => resume.selectedTheme)
  resumes?: Resume[];
}
