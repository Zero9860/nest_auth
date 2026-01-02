import { Controller, Post, Body, Get, Param, Delete, Patch, UseGuards, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { AssignmentService } from './assignment.service';
import { CreateAssignmentDto } from './entity/dto/assignment.dto';
import { JwtAuthGuard } from 'src/modules/common/guards/jwt-authguards';
import { RoleGuard } from 'src/modules/common/guards/role.guards';
import { Role } from 'src/modules/user/role.enum';
import { Roles } from 'src/modules/common/decorator/role.decorator';

@ApiTags('assignments')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RoleGuard)
@Controller('assignments')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  // Static routes first
  @Post('create')
  @Roles(Role.TEACHER)
  @ApiOperation({ summary: 'Create a new assignment' })
  @ApiResponse({ status: 201, description: 'Assignment created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Requires TEACHER role' })
  createAssignment(@Body() createDto: CreateAssignmentDto) {
    return this.assignmentService.createAssignment(createDto);
  }

  @Get('all')
  @Roles(Role.STUDENT, Role.TEACHER)
  @ApiOperation({ summary: 'Get all assignments' })
  @ApiResponse({ status: 200, description: 'List of assignments' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Requires STUDENT or TEACHER role' })
  findAllAssignments() {
    return this.assignmentService.findAssignmentList();
  }

  // Dynamic ID routes come last
  @Get('get/:id')
  @Roles(Role.ADMIN, Role.STUDENT, Role.TEACHER)
  @ApiOperation({ summary: 'Get assignment by ID' })
  @ApiParam({ name: 'id', description: 'Assignment ID', type: Number })
  @ApiResponse({ status: 200, description: 'Assignment details' })
  @ApiResponse({ status: 400, description: 'Bad request - Invalid ID' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Requires appropriate role' })
  @ApiResponse({ status: 404, description: 'Assignment not found' })
  findAssignment(@Param('id') id: string) {
    const numericId = Number(id);
    if (isNaN(numericId)) throw new BadRequestException('ID must be a number');
    return this.assignmentService.findAssignmentById(numericId);
  }

   @Patch('update/:id')
  @Roles(Role.TEACHER)
  @ApiOperation({ summary: 'Update assignment by ID' })
  @ApiParam({ name: 'id', description: 'Assignment ID', type: Number })
  @ApiResponse({ status: 200, description: 'Assignment updated successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - Invalid ID' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Requires TEACHER role' })
  @ApiResponse({ status: 404, description: 'Assignment not found' })
  updateAssignment(@Param('id') id: string, @Body() updateDto: CreateAssignmentDto) {
    return this.assignmentService.updateAssignment(Number(id), updateDto);
  }

  @Delete('delete/:id')
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: 'Delete assignment by ID' })
  @ApiParam({ name: 'id', description: 'Assignment ID', type: Number })
  @ApiResponse({ status: 200, description: 'Assignment deleted successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - Invalid ID' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Requires ADMIN or TEACHER role' })
  @ApiResponse({ status: 404, description: 'Assignment not found' })
  deleteAssignment(@Param('id') id: string) {
    return this.assignmentService.deleteAssignment(Number(id));
  }
}
