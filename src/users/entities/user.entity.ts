import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import type { Notification } from '../../notifications/entities/notification.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: string;

  @Column('text')
  fullName: string;

  @Column('text', {
    unique: true,
  })
  email: string;

  @Column('text')
  password: string;

  @Column('text')
  phoneNumber: string;

  @OneToMany('Notification', 'user')
  notification: Notification;

  @Column('bool', {
    default: true,
  })
  isActive: boolean;
}
