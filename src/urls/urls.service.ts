import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Url } from './entities/url.entity';
import { Repository } from 'typeorm';
import { CreateUrlDto } from './dto/create-url.dto';
import { nanoid } from 'nanoid';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { type Cache } from 'cache-manager';
import { REQUEST } from '@nestjs/core';
import { type Request } from 'express';
import { ClicksService } from 'src/clicks/clicks.service';
import { CreateClickDto } from 'src/clicks/dto/create-click.dto';
import { Click } from 'src/clicks/entities/click.entity';

@Injectable()
export class UrlsService {
  constructor(
    @InjectRepository(Url) private urlsRepo: Repository<Url>,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    @Inject(REQUEST) private readonly request: Request,
    private readonly clicksService: ClicksService,
  ) {}

  //create url
  async create(createUrlDto: CreateUrlDto, userId: string) {
    const { longUrl } = createUrlDto;
    const id = nanoid(6);

    const url = this.urlsRepo.create({
      original_url: longUrl,
      user: {
        id: userId,
      },
      short_code: id,
      expires_at: new Date(),
    });

    await this.urlsRepo.save(url);

    return url;
  }

  async findByShortCode(short_code: string): Promise<Url | undefined> {
    const url_cache: Url | undefined = await this.cacheManager.get(short_code);
    if (url_cache) {
      return url_cache;
    }

    const url = await this.urlsRepo.findOne({
      where: {
        short_code,
      },
    });

    if (!url) throw new NotFoundException('Invalid URL');
    await this.cacheManager.set(url.short_code, url);

    return url;
  }

  // update click count
  async analytics(short_code: string) {
    const url = await this.findByShortCode(short_code);
    if (!url) throw new NotFoundException();

    const click_count = (await this.clicksService.findById(url.id)).length;

    return {
      url: url.original_url,
      clicks: click_count,
      createdAt: url.created_at,
    };
  }

  async redirect(short_code: string) {
    const url = await this.findByShortCode(short_code);
    if (!url) throw new NotFoundException();

    const createClickDto: CreateClickDto = {
      ip_address: this.request.ip || '',
      user_agent: this.request.headers['user-agent'] || '',
      country: 'Malaysia',
      url_id: url.id,
    };

    await this.clicksService.create(createClickDto);

    return url.original_url;
  }
}
