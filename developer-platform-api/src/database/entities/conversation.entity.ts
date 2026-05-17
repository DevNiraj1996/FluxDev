import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';
import { User } from './user.entity';
import { Message } from './message.entity';

@Entity('conversations')
@Index(['recruiterId'])
@Index(['developerId'])
@Index(['recruiterId', 'developerId'], { unique: true })
export class Conversation {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  recruiterId!: string;

  @Column({ type: 'uuid' })
  developerId!: string;

  @Column({ type: 'text', nullable: true })
  lastMessagePreview?: string;

  @Column({ type: 'timestamp', nullable: true })
  lastMessageAt?: Date;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt!: Date;

  @ManyToOne(() => User, (user) => user.recruiterConversations, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'recruiterId' })
  recruiter?: User;

  @ManyToOne(() => User, (user) => user.developerConversations, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'developerId' })
  developer?: User;

  @OneToMany(() => Message, (message) => message.conversation, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  messages?: Message[];
}
