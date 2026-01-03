import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ICowRepository } from '../../domain/cow.repository';
import { Cow } from '../../domain/cow.model';
import { CowEntity } from './typeorm/cow.entity';
import { CowMapper } from './cow.mapper';
import { CreateCowDto } from '../../dto/create-cow.dto';
import { UpdateCowDto } from '../../dto/update-cow.dto';

@Injectable()
export class CowRepository implements ICowRepository {
    constructor(
        @InjectRepository(CowEntity)
        private readonly repository: Repository<CowEntity>,
    ) { }

    async findAll(): Promise<Cow[]> {
        const entities = await this.repository.find();
        return entities.map(item => CowMapper.toDomain(item));
    }

    async findById(id: number): Promise<Cow | null> {
        const entity = await this.repository.findOneBy({ id });
        return entity ? CowMapper.toDomain(entity) : null;
    }

    async create(data: CreateCowDto): Promise<Cow> {
        const persistenceData = {
            ...data,
            entryDate: data.entryDate ? new Date(data.entryDate).toISOString() : new Date().toISOString()
        };
        const entity = this.repository.create(persistenceData);
        const saved = await this.repository.save(entity);
        return CowMapper.toDomain(saved);
    }

    async update(id: number, data: UpdateCowDto): Promise<Cow | null> {
        const updateData: any = { ...data };
        if (data.entryDate) {
            updateData.entryDate = new Date(data.entryDate).toISOString();
        }
        await this.repository.update(id, updateData);
        return this.findById(id);
    }

    async delete(id: number): Promise<void> {
        await this.repository.delete(id);
    }
}
