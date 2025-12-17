import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Request,
  Response,
  UseGuards,
} from '@nestjs/common';
import { UrlsService } from './urls.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('urls')
export class UrlsController {
  constructor(private readonly urlsService: UrlsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('shorten')
  create(@Body() createUrlDto: CreateUrlDto, @Request() req: any) {
    return this.urlsService.create(createUrlDto, req.user.userId);
  }

  @Get('/stats/:shortCode')
  async statistics(@Param('shortCode') shortCode: string) {
    return this.urlsService.analytics(shortCode);
  }

  @Get(':shortCode')
  async redirect(@Param('shortCode') shortCode: string, @Response() res: any) {
    const original_url = await this.urlsService.redirect(shortCode);
    res.redirect(original_url);
  }
}
