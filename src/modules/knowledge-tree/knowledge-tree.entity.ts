import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../user/user.entity';
import { KnowledgeNode } from './knowledge-node.entity';

@Entity('knowledge_trees')
export class KnowledgeTree {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => User, user => user.knowledgeTrees)
  owner: User;

  @OneToMany(() => KnowledgeNode, node => node.tree)
  nodes: KnowledgeNode[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}