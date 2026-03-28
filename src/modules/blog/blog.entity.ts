import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { KnowledgePoint } from '../knowledge-tree/knowledge-point.entity';
import { User } from '../user/user.entity';

@Entity('blogs')
export class Blog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ type: 'json', nullable: true })
  content: any; // TipTap 生成的 JSON 结构

  @Column({ default: 'draft' }) // draft, published
  status: string;//我还多一个状态

  @ManyToOne(() => User, user => user.blogs)
  author: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
  
  @OneToMany(() => KnowledgePoint, point => point.blog)
  knowledgePoints: KnowledgePoint[];
}