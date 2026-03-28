import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Blog } from './blog.entity';

@Injectable()
export class BlogService {
  constructor(
    @InjectRepository(Blog)
    private blogRepo: Repository<Blog>,
  ) {}

  async create(userId: string, title: string, content?: any): Promise<Blog> {
    const blog = this.blogRepo.create({
      title,
      content,
      author: { id: userId },
    });
    return this.blogRepo.save(blog);
  }

  async findAll(userId: string): Promise<Blog[]> {
    return this.blogRepo.find({
      where: { author: { id: userId } },
      order: { updatedAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string): Promise<Blog> {
    const blog = await this.blogRepo.findOne({
      where: { id, author: { id: userId } },
      relations: ['knowledgePoints'],
    });
    if (!blog) throw new NotFoundException('博客不存在');
    return blog;
  }

  async update(id: string, userId: string, title: string, content?: any): Promise<Blog> {
    const blog = await this.findOne(id, userId);
    blog.title = title;
    if (content !== undefined) blog.content = content;
    return this.blogRepo.save(blog);
  }

  async delete(id: string, userId: string): Promise<void> {
    const blog = await this.findOne(id, userId);
    await this.blogRepo.remove(blog);
  }
}