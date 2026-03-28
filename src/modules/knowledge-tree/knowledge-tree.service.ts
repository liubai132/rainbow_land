import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Repository } from 'typeorm';
import { KnowledgeNode } from './knowledge-node.entity';
import { KnowledgePoint } from './knowledge-point.entity';
import { KnowledgeTree } from './knowledge-tree.entity';

@Injectable()
export class KnowledgeTreeService {
  constructor(
    @InjectRepository(KnowledgeTree)
    private treeRepo: Repository<KnowledgeTree>,
    @InjectRepository(KnowledgeNode)
    private nodeRepo: Repository<KnowledgeNode>,
    @InjectRepository(KnowledgePoint)
    private pointRepo: Repository<KnowledgePoint>,
  ) {}

  // 创建知识树
  async createTree(userId: string, name: string, description?: string): Promise<KnowledgeTree> {
    const tree = this.treeRepo.create({ name, description, owner: { id: userId } });
    return this.treeRepo.save(tree);
  }

  // 获取用户的所有知识树
  async getUserTrees(userId: string): Promise<KnowledgeTree[]> {
    return this.treeRepo.find({ where: {  owner: { id: userId } }, relations: ['nodes'] });
  }

  // 获取树的结构（节点树）
  async getTreeStructure(treeId: string): Promise<KnowledgeNode[]> {
    const nodes = await this.nodeRepo.find({
      where: { tree: { id: treeId } },
      relations: ['knowledgePoint', 'children', 'parent'],
    });
    // 构建树形结构（这里只返回根节点，后续前端递归处理）
    return nodes.filter(node => !node.parent);
  }

  // 添加知识点到树（创建节点）
  async addKnowledgePointToTree(
    treeId: string,
    knowledgePointId: string,
    parentNodeId?: string,
    order?: number,
  ): Promise<KnowledgeNode> {
    const node = this.nodeRepo.create({
      tree: { id: treeId },
      knowledgePoint: { id: knowledgePointId },
      parent: parentNodeId ? { id: parentNodeId } :  undefined,
      order: order ?? 0,
    });
    return this.nodeRepo.save(node);
  }

  // 获取知识点在特定树中的上下文（父、子、同级）
  async getNodeContext(treeId: string, nodeId: string): Promise<{ parent: KnowledgeNode; children: KnowledgeNode[]; siblings: KnowledgeNode[] }> {
    const node = await this.nodeRepo.findOne({ where: { id: nodeId }, relations: ['parent', 'children'] });
    if (!node) throw new Error('Node not found');
    const siblings = await this.nodeRepo.find({
      where: {
        tree: { id: treeId },
        parent: node.parent ? { id: node.parent.id } : IsNull(), // 使用 IsNull() 处理 null 条件
      },
      relations: ['knowledgePoint'],
    });
    return {
      parent: node.parent,
      children: node.children,
      siblings: siblings.filter(s => s.id !== node.id),
    };
  }
}