import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { Blog } from '../blog/blog.entity';
import { KnowledgeTree } from '../knowledge-tree/knowledge-tree.entity';
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  email?: string;
  @OneToMany(() => Blog, (blog) => blog.author)
  blogs: Blog[];
  @OneToMany(() => KnowledgeTree, (tree) => tree.owner)
  knowledgeTrees: KnowledgeTree[];

  
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}