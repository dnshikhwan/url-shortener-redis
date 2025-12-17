import { Url } from 'src/urls/entities/url.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('clicks')
export class Click {
  @PrimaryGeneratedColumn()
  id: string;

  @ManyToOne(() => Url, (url) => url.clicks)
  @JoinColumn({ name: 'url_id' })
  url: Url;

  @Column()
  ip_address: string;

  @Column()
  user_agent: string;

  @Column()
  country: string;

  @CreateDateColumn()
  created_at: Date;
}
