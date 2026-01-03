import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { MilkingLog } from '../../../../milking/milking.entity';

@Entity()
export class CowEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    tagNumber: string;

    @Column()
    breed: string;

    @Column()
    age: number;

    @Column({ type: 'date', default: () => 'CURRENT_DATE' })
    entryDate: string;

    @Column({ default: 'Healthy' })
    healthStatus: string;

    @OneToMany(() => MilkingLog, (log) => log.cow)
    milkingLogs: MilkingLog[];
}
