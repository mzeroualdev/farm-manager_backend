import { Controller, Get, Post, Body, Param, Delete, Put, Query } from '@nestjs/common';
import { MilkingService } from './milking.service';
import { MilkingLog } from './milking.entity';

@Controller('milking')
export class MilkingController {
    constructor(private readonly milkingService: MilkingService) { }

    @Get()
    findAll(@Query('cowId') cowId?: string): Promise<MilkingLog[]> {
        if (cowId) {
            return this.milkingService.findByCowId(+cowId);
        }
        return this.milkingService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): Promise<MilkingLog> {
        return this.milkingService.findOne(+id);
    }

    @Post()
    create(@Body() milkingLog: Partial<MilkingLog>): Promise<MilkingLog> {
        return this.milkingService.create(milkingLog);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<void> {
        return this.milkingService.remove(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() milkingLog: Partial<MilkingLog>): Promise<MilkingLog> {
        return this.milkingService.update(+id, milkingLog);
    }
}
