import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private usersRepo: Repository<User>) { }

  // create user 
  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.usersRepo.create(createUserDto)
    await this.usersRepo.save(user)
    return user
  }

  // find all user
  findAll(): Promise<User[]> {
    return this.usersRepo.find()
  }

  findByUsername(username: string) {
    return this.usersRepo.findOne({
      where: {
        username
      }
    })
  }
}
