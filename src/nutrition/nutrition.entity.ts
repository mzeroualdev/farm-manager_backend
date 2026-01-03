import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class NutritionPlan {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column()
    feedType: string;

    @Column('float')
    quantityPerDay: number;
}
