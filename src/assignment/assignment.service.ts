import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assignment } from './entity/assignment.entity';
import { CreateAssignmentDto } from './entity/dto/assignment.dto';
import { UpdateAssignmentDto } from './entity/dto/update.dto';

@Injectable()
export class AssignmentService {
  constructor(
    @InjectRepository(Assignment)
    private readonly repo: Repository<Assignment>,
  ) {}

  // Create
  async createAssignment(createDto: CreateAssignmentDto): Promise<Assignment> {
    const assignment = this.repo.create(createDto);
    return await this.repo.save(assignment);
  }

  // Read all
  async findAssignmentList(): Promise<Assignment[]> {
    return await this.repo.find();
  }

  // Read one
  async findAssignmentById(id: number): Promise<Assignment> {
    const assignment = await this.repo.findOneBy({ id });

    if (!assignment) {
      throw new NotFoundException(`Assignment with id ${id} not found`);
    }

    return assignment;
  }

  // Update
  async updateAssignment(
    id: number,
    updateDto: UpdateAssignmentDto,
  ): Promise<Assignment> {
    const assignment = await this.findAssignmentById(id);

    Object.assign(assignment, updateDto);
    return await this.repo.save(assignment);
  }

  // Delete
  async deleteAssignment(id: number): Promise<{ message: string }> {
    const assignment = await this.findAssignmentById(id);

    await this.repo.remove(assignment);
    return { message: `Assignment with id ${id} deleted successfully` };
  }
}
