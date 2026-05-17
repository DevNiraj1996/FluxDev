import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  OneToMany,
  Index,
} from 'typeorm';
import { DeveloperProfile } from './developer-profile.entity';
import { Project } from './project.entity';
import { Conversation } from './conversation.entity';
import { Message } from './message.entity';
import { UserRole } from './user-role.enum';
import { Resume } from './resume.entity';

@Entity('users')
@Index(['email'], { unique: true })
@Index(['role'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 255, nullable: true, unique: true })
  publicSlug!: string | null;

  @Column({ type: 'text' })
  passwordHash!: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.DEVELOPER })
  role!: UserRole;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt!: Date;

  // Relations
  @OneToOne(() => DeveloperProfile, (profile) => profile.user, {
    cascade: true,
    onDelete: 'CASCADE',
  })
  developerProfile?: DeveloperProfile;

  @OneToMany(() => Project, (project) => project.owner)
  projects?: Project[];

  @OneToMany(() => Message, (message) => message.sender)
  sentMessages?: Message[];

  @OneToMany(() => Conversation, (conversation) => conversation.recruiter)
  recruiterConversations?: Conversation[];

  @OneToMany(() => Conversation, (conversation) => conversation.developer)
  developerConversations?: Conversation[];

  @OneToOne(() => Resume, (resume) => resume.owner)
  resume?: Resume;
}
