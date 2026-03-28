import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, Tree, UpdateDateColumn } from 'typeorm';
import { KnowledgePoint } from './knowledge-point.entity';
import { KnowledgeTree } from './knowledge-tree.entity';

@Entity('knowledge_nodes')
@Tree('closure-table') // 使用闭包表实现树形结构
export class KnowledgeNode {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  label: string; // 节点显示名称
  
  @ManyToOne(() => KnowledgeTree, tree => tree.nodes)
  tree: KnowledgeTree;

  @ManyToOne(() => KnowledgePoint, point => point.nodes)
  knowledgePoint: KnowledgePoint;

  @ManyToOne(() => KnowledgeNode, node => node.children, { nullable: true })
  parent: KnowledgeNode;

  @OneToMany(() => KnowledgeNode, node => node.parent)
  children: KnowledgeNode[];

  @Column({ default: 0 })
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}