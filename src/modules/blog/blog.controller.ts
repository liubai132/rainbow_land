import { Body, Controller, Delete, Get, Param, Post, Put, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { BlogService } from './blog.service';

@Controller('blog')
@UseGuards(JwtAuthGuard)
export class BlogController {
  constructor(private blogService: BlogService) {}

  @Post()
  async create(@Request() req, @Body() body: { title: string; content?: any }) {
    return this.blogService.create(req.user.userId, body.title, body.content);
  }

  @Get()
  async findAll(@Request() req) {
    return this.blogService.findAll(req.user.userId);
  }

  @Get(':id')
  async findOne(@Request() req, @Param('id') id: string) {
    return this.blogService.findOne(id, req.user.userId);
  }

  @Put(':id')
  async update(@Request() req, @Param('id') id: string, @Body() body: { title: string; content?: any }) {
    return this.blogService.update(id, req.user.userId, body.title, body.content);
  }

  @Delete(':id')
  async delete(@Request() req, @Param('id') id: string) {
    return this.blogService.delete(id, req.user.userId);
  }
}