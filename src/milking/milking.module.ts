import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MilkingController } from './milking.controller';
import { MilkingService } from './milking.service';
import { MilkingLog } from './milking.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MilkingLog])],
  controllers: [MilkingController],
  providers: [MilkingService],
})
export class MilkingModule { }
