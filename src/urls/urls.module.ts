import { Module } from '@nestjs/common';
import { UrlsController } from './urls.controller';
import { UrlsService } from './urls.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Url } from './entities/url.entity';
import { ClicksModule } from 'src/clicks/clicks.module';
import { Click } from 'src/clicks/entities/click.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Url]), ClicksModule],
  controllers: [UrlsController],
  providers: [UrlsService],
})
export class UrlsModule {}
