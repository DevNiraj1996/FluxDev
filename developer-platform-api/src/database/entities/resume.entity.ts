import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './user.entity';
import { Theme } from './theme.entity';

@Entity('resumes')
@Index(['ownerId'], { unique: true })
@Index(['isPublished'])
@Index(['selectedThemeId'])
export class Resume {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid', unique: true })
  ownerId!: string;

  @Column({ type: 'uuid', nullable: true })
  selectedThemeId!: string | null;

  @Column({ type: 'jsonb', nullable: true })
  personalInfo!: Record<string, unknown> | null;

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  educationEntries!: Record<string, unknown>[];

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  experienceEntries!: Record<string, unknown>[];

  @Column({ type: 'boolean', default: false })
  isPublished!: boolean;

  @Column({ type: 'smallint', default: 0 })
  completedStep!: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt!: Date;

  @OneToOne(() => User, (user) => user.resume, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'ownerId' })
  owner?: User;

  @ManyToOne(() => Theme, (theme) => theme.resumes, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'selectedThemeId' })
  selectedTheme?: Theme | null;
}
