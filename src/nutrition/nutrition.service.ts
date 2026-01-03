import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NutritionPlan } from './nutrition.entity';

@Injectable()
export class NutritionService {
    constructor(
        @InjectRepository(NutritionPlan)
        private nutritionRepository: Repository<NutritionPlan>,
    ) { }

    findAll(): Promise<NutritionPlan[]> {
        return this.nutritionRepository.find();
    }

    async findOne(id: number): Promise<NutritionPlan> {
        const plan = await this.nutritionRepository.findOneBy({ id });
        if (!plan) {
            throw new NotFoundException(`Nutrition plan with ID ${id} not found`);
        }
        return plan;
    }

    create(plan: Partial<NutritionPlan>): Promise<NutritionPlan> {
        return this.nutritionRepository.save(plan);
    }

    async remove(id: number): Promise<void> {
        await this.nutritionRepository.delete(id);
    }

    async update(id: number, plan: Partial<NutritionPlan>): Promise<NutritionPlan> {
        await this.nutritionRepository.update(id, plan);
        return this.findOne(id);
    }
}
