import { BadRequestException, Injectable } from '@nestjs/common';
import { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt'
import { CreateUserDto } from '../users/dto/create-user.dto';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService, private jwtService: JwtService) { }

  async signUp(createUserDto: CreateUserDto): Promise<User> {
    const { username, password } = createUserDto

    // check for existing user
    const existing = await this.usersService.findByUsername(username)
    if (existing) throw new BadRequestException()

    const hashedPassword = await this.hashPassword(password)

    const user = await this.usersService.create({
      username,
      password: hashedPassword
    })

    return user
  }

  async login(createUserDto: CreateUserDto) {
    const { username, password } = createUserDto

    const user = await this.usersService.findByUsername(username)
    if (!user) throw new BadRequestException('Invalid username or password')

    if (!this.verifyPassword(password, user.password)) {
      throw new BadRequestException('Invalid username or password')
    }

    const payload = {
      username: user.username,
      sub: user.id
    }

    const accessToken = this.jwtService.sign(payload)

    return {
      user,
      accessToken
    }
  }

  hashPassword(password: string) {
    return bcrypt.hash(password, 10)
  }

  verifyPassword(password: string, hash: string) {
    return bcrypt.compare(password, hash)
  }
}
