import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MilkingLog } from './milking.entity';

@Injectable()
export class MilkingService {
    constructor(
        @InjectRepository(MilkingLog)
        private milkingRepository: Repository<MilkingLog>,
    ) { }

    findAll(): Promise<MilkingLog[]> {
        return this.milkingRepository.find({ relations: ['cow'] });
    }

    async findOne(id: number): Promise<MilkingLog> {
        const log = await this.milkingRepository.findOne({ where: { id }, relations: ['cow'] });
        if (!log) {
            throw new NotFoundException(`Milking log with ID ${id} not found`);
        }
        return log;
    }

    async create(milkingLog: Partial<MilkingLog>): Promise<MilkingLog> {
        const newLog = this.milkingRepository.create(milkingLog);
        return this.milkingRepository.save(newLog);
    }

    async remove(id: number): Promise<void> {
        await this.milkingRepository.delete(id);
    }

    async update(id: number, milkingLog: Partial<MilkingLog>): Promise<MilkingLog> {
        await this.milkingRepository.update(id, milkingLog);
        return this.findOne(id);
    }

    findByCowId(cowId: number): Promise<MilkingLog[]> {
        return this.milkingRepository.find({ where: { cow: { id: cowId } }, relations: ['cow'] });
    }
}
