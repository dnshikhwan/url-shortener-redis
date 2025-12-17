import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Click } from './entities/click.entity';
import { Repository } from 'typeorm';
import { CreateClickDto } from './dto/create-click.dto';

@Injectable()
export class ClicksService {
  constructor(@InjectRepository(Click) private clicksRepo: Repository<Click>) {}

  // create
  async create(createClickDto: CreateClickDto) {
    const { ip_address, user_agent, country, url_id } = createClickDto;
    const click = this.clicksRepo.create({
      ip_address,
      user_agent,
      country,
      url: {
        id: url_id,
      },
    });
    await this.clicksRepo.save(click);
    return click;
  }

  // find by url_id
  findById(url_id: string) {
    return this.clicksRepo.find({
      where: {
        url: {
          id: url_id,
        },
      },
    });
  }
}
