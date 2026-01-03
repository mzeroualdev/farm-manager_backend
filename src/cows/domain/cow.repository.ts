import { Cow } from './cow.model';
import { CreateCowDto } from '../dto/create-cow.dto';
import { UpdateCowDto } from '../dto/update-cow.dto';

export const COW_REPOSITORY = 'COW_REPOSITORY';

export interface ICowRepository {
    findAll(): Promise<Cow[]>;
    findById(id: number): Promise<Cow | null>;
    create(data: CreateCowDto): Promise<Cow>;
    update(id: number, data: UpdateCowDto): Promise<Cow | null>;
    delete(id: number): Promise<void>;
}
