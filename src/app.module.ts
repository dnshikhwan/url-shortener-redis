import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CacheModule } from '@nestjs/cache-manager';
import KeyvRedis from '@keyv/redis';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Url } from './urls/entities/url.entity';
import { Click } from './clicks/entities/click.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
import { UrlsModule } from './urls/urls.module';
import { ClicksModule } from './clicks/clicks.module';

@Module({
  imports: [
    CacheModule.registerAsync({
      useFactory: async () => {
        return {
          store: new KeyvRedis('redis://localhost:6379'),
        };
      },
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root',
      database: 'url-shortener',
      entities: [User, Url, Click],
      synchronize: true,
    }),
    PassportModule,
    JwtModule,
    AuthModule,
    UrlsModule,
    ClicksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
