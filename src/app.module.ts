import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CowsModule } from './cows/cows.module';
import { MilkingModule } from './milking/milking.module';
import { NutritionModule } from './nutrition/nutrition.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CowEntity } from './cows/infrastructure/persistence/typeorm/cow.entity';
import { MilkingLog } from './milking/milking.entity';
import { NutritionPlan } from './nutrition/nutrition.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_DATABASE || 'dairy_farm',
      entities: [CowEntity, MilkingLog, NutritionPlan],
      synchronize: true,
    }),
    CowsModule,
    MilkingModule,
    NutritionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
