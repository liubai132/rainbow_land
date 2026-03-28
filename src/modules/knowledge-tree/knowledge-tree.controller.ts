import { Body, Controller, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { KnowledgeTreeService } from './knowledge-tree.service';

@Controller('knowledge-tree')
@UseGuards(JwtAuthGuard)
export class KnowledgeTreeController {
  constructor(private readonly treeService: KnowledgeTreeService) {}

  @Post('create')
  async createTree(@Request() req, @Body() body: { name: string; description?: string }) {
    return this.treeService.createTree(req.user.userId, body.name, body.description);
  }

  @Get('user')
  async getUserTrees(@Request() req) {
    return this.treeService.getUserTrees(req.user.userId);
  }

  @Get(':treeId/structure')
  async getTreeStructure(@Param('treeId') treeId: string) {
    return this.treeService.getTreeStructure(treeId);
  }

  @Post(':treeId/add-point')
  async addPointToTree(
    @Param('treeId') treeId: string,
    @Body() body: { knowledgePointId: string; parentNodeId?: string; order?: number },
  ) {
    return this.treeService.addKnowledgePointToTree(treeId, body.knowledgePointId, body.parentNodeId, body.order);
  }

  @Get(':treeId/node/:nodeId/context')
  async getNodeContext(@Param('treeId') treeId: string, @Param('nodeId') nodeId: string) {
    return this.treeService.getNodeContext(treeId, nodeId);
  }
}