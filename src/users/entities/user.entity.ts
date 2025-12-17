import { Url } from 'src/urls/entities/url.entity';
import {
  PrimaryGeneratedColumn,
  Entity,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  username: string;

  @Column()
  password: string;

  @OneToMany(() => Url, (url) => url.user)
  url: Url[];

  @CreateDateColumn()
  createdAt: Date;
}
