import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import type { User } from '../../users/entities/user.entity.js';

@Entity('notifications')
export class Notification {

  @PrimaryGeneratedColumn()
  id: string;
  @Column('text')
  title: string;
  @Column('text')
  description: string;
  @Column('text')
  chanel: string;

  @Column('text', {default: 'Non'})
  sendTo: string

  @Column('text', { default: 'PENDING' })
  status: string;

  @ManyToOne('User', 'notification')
  user: User

  @CreateDateColumn()
  createdAt: Date;
}
