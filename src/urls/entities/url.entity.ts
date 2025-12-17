import { Click } from 'src/clicks/entities/click.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('urls')
export class Url {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  original_url: string;

  @Column({
    unique: true,
  })
  short_code: string;

  @Column({
    type: 'int',
    default: 0,
  })
  click_count: number;

  @ManyToOne(() => User, (user) => user.id)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => Click, (click) => click.url)
  clicks: Click[];

  @Column({
    type: 'timestamp',
  })
  expires_at: Date;

  @CreateDateColumn()
  created_at: Date;
}
