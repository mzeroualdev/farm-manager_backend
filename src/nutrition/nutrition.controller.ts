import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { NutritionService } from './nutrition.service';
import { NutritionPlan } from './nutrition.entity';

@Controller('nutrition')
export class NutritionController {
    constructor(private readonly nutritionService: NutritionService) { }

    @Get()
    findAll(): Promise<NutritionPlan[]> {
        return this.nutritionService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): Promise<NutritionPlan> {
        return this.nutritionService.findOne(+id);
    }

    @Post()
    create(@Body() plan: Partial<NutritionPlan>): Promise<NutritionPlan> {
        return this.nutritionService.create(plan);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<void> {
        return this.nutritionService.remove(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() plan: Partial<NutritionPlan>): Promise<NutritionPlan> {
        return this.nutritionService.update(+id, plan);
    }
}
