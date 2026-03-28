import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BlogModule } from '../blog/blog.module';
import { UserModule } from '../user/user.module';
import { KnowledgeNode } from './knowledge-node.entity';
import { KnowledgePoint } from './knowledge-point.entity';
import { KnowledgeTreeController } from './knowledge-tree.controller';
import { KnowledgeTree } from './knowledge-tree.entity';
import { KnowledgeTreeService } from './knowledge-tree.service';

@Module({
  imports: [TypeOrmModule.forFeature([KnowledgeTree, KnowledgeNode, KnowledgePoint]), UserModule, BlogModule],
  providers: [KnowledgeTreeService],
  controllers: [KnowledgeTreeController],
  exports: [KnowledgeTreeService],
})
export class KnowledgeTreeModule {}