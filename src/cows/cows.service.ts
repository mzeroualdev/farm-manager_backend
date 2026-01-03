import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCowDto } from './dto/create-cow.dto';
import { UpdateCowDto } from './dto/update-cow.dto';
import { Cow } from './domain/cow.model';
import { COW_REPOSITORY, type ICowRepository } from './domain/cow.repository';

@Injectable()
export class CowsService {
    constructor(
        @Inject(COW_REPOSITORY)
        private readonly cowRepository: ICowRepository,
    ) { }

    async create(createCowDto: CreateCowDto): Promise<Cow> {
        return this.cowRepository.create(createCowDto);
    }

    async findAll(): Promise<Cow[]> {
        return this.cowRepository.findAll();
    }

    async findOne(id: number): Promise<Cow> {
        const cow = await this.cowRepository.findById(id);
        if (!cow) {
            throw new NotFoundException(`Cow with ID ${id} not found`);
        }
        return cow;
    }

    async update(id: number, updateCowDto: UpdateCowDto): Promise<Cow> {
        const updated = await this.cowRepository.update(id, updateCowDto);
        if (!updated) {
            throw new NotFoundException(`Cow with ID ${id} not found`);
        }
        return updated;
    }

    async remove(id: number): Promise<void> {
        await this.cowRepository.delete(id);
    }
}
