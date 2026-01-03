import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { CowsService } from './cows.service';
import { Cow } from './domain/cow.model';
import { CreateCowDto } from './dto/create-cow.dto';
import { UpdateCowDto } from './dto/update-cow.dto';

@Controller('cows')
export class CowsController {
    constructor(private readonly cowsService: CowsService) { }

    @Get()
    findAll(): Promise<Cow[]> {
        return this.cowsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): Promise<Cow> {
        return this.cowsService.findOne(+id);
    }

    @Post()
    create(@Body() createCowDto: CreateCowDto): Promise<Cow> {
        return this.cowsService.create(createCowDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string): Promise<void> {
        return this.cowsService.remove(+id);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() updateCowDto: UpdateCowDto): Promise<Cow> {
        return this.cowsService.update(+id, updateCowDto);
    }
}
