import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { CowEntity } from '../cows/infrastructure/persistence/typeorm/cow.entity';

@Entity()
export class MilkingLog {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'date' })
    date: string;

    @Column()
    time: string; // 'AM' or 'PM'

    @Column('float')
    quantityLiters: number;

    @Column({ nullable: true })
    notes: string;

    @ManyToOne(() => CowEntity, (cow) => cow.milkingLogs, { onDelete: 'CASCADE' })
    cow: CowEntity;
}
