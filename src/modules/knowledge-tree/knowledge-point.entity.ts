import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Blog } from '../blog/blog.entity';
import { KnowledgeNode } from './knowledge-node.entity';

@Entity('knowledge_points')
export class KnowledgePoint {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string; // 知识点名称
  @Column()
  anchorId: string; // 在博客中的锚点ID
  @ManyToOne(() => Blog, blog => blog.knowledgePoints)
  blog: Blog;

  @Column('text')
  text: string; // 知识点文本内容（用于预览）

  @OneToMany(() => KnowledgeNode, node => node.knowledgePoint)
  nodes: KnowledgeNode[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}