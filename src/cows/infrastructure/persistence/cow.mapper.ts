import { Cow } from '../../domain/cow.model';
import { CowEntity } from './typeorm/cow.entity';

export class CowMapper {
    static toDomain(entity: CowEntity): Cow {
        return new Cow(
            entity.id,
            entity.tagNumber,
            entity.breed,
            entity.age,
            entity.healthStatus,
            new Date(entity.entryDate),
        );
    }

    static toPersistence(domain: Cow): CowEntity {
        const entity = new CowEntity();
        entity.id = domain.id;
        entity.tagNumber = domain.tagNumber;
        entity.breed = domain.breed;
        entity.age = domain.age;
        entity.healthStatus = domain.healthStatus;
        entity.entryDate = domain.entryDate.toISOString();
        return entity;
    }
}
