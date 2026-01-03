import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CowsController } from './cows.controller';
import { CowsService } from './cows.service';
import { CowEntity } from './infrastructure/persistence/typeorm/cow.entity';
import { CowRepository } from './infrastructure/persistence/cow.repository';
import { COW_REPOSITORY } from './domain/cow.repository';

@Module({
  imports: [TypeOrmModule.forFeature([CowEntity])],
  controllers: [CowsController],
  providers: [
    CowsService,
    {
      provide: COW_REPOSITORY,
      useClass: CowRepository,
    },
  ],
})
export class CowsModule { }
