import { Test, TestingModule } from '@nestjs/testing';
import { CowsService } from './cows.service';
import { COW_REPOSITORY } from './domain/cow.repository';
import { NotFoundException } from '@nestjs/common';

const mockCowRepository = {
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('CowsService', () => {
  let service: CowsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CowsService,
        {
          provide: COW_REPOSITORY,
          useValue: mockCowRepository,
        },
      ],
    }).compile();

    service = module.get<CowsService>(CowsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of cows', async () => {
      const result = [{ id: 1, tagNumber: '123' }];
      mockCowRepository.findAll.mockResolvedValue(result);

      expect(await service.findAll()).toBe(result);
    });
  });

  describe('findOne', () => {
    it('should return a single cow', async () => {
      const result = { id: 1, tagNumber: '123' };
      mockCowRepository.findById.mockResolvedValue(result);

      expect(await service.findOne(1)).toBe(result);
    });

    it('should throw NotFoundException if cow not found', async () => {
      mockCowRepository.findById.mockResolvedValue(null);

      await expect(service.findOne(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create a new cow', async () => {
      const dto = {
        tagNumber: '123',
        breed: 'Holstein',
        age: 2,
        healthStatus: 'Healthy',
      };
      const result = { id: 1, ...dto };
      mockCowRepository.create.mockResolvedValue(result);

      expect(await service.create(dto)).toBe(result);
    });
  });

  describe('update', () => {
    it('should update a cow', async () => {
      const dto = { healthStatus: 'Sick' };
      const result = { id: 1, tagNumber: '123', ...dto };
      mockCowRepository.update.mockResolvedValue(result);

      expect(await service.update(1, dto)).toBe(result);
    });

    it('should throw NotFoundException if cow to update not found', async () => {
      mockCowRepository.update.mockResolvedValue(null);

      await expect(service.update(1, {})).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should remove a cow', async () => {
      mockCowRepository.delete.mockResolvedValue(undefined);

      await expect(service.remove(1)).resolves.not.toThrow();
      expect(mockCowRepository.delete).toHaveBeenCalledWith(1);
    });
  });
});
