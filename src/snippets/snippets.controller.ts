import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { SnippetsService } from './snippets.service';
import { ParseObjectIdPipe } from '@nestjs/mongoose';
import { CreateUpdateSnippetDto } from './dto/create-update-snippet.dto';

@Controller('snippets')
export class SnippetsController {
  constructor(private readonly snippetsService: SnippetsService) {}

  @Get()
  getAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('q') q?: string,
    @Query('tag') tag?: string,
  ) {
    return this.snippetsService.getAll(Number(page), Number(limit), q, tag);
  }

  @Get(':id')
  getOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.snippetsService.getOne(id);
  }

  @Post()
  create(@Body() dto: CreateUpdateSnippetDto) {
    return this.snippetsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseObjectIdPipe) id: string,
    @Body() dto: CreateUpdateSnippetDto,
  ) {
    return this.snippetsService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id', ParseObjectIdPipe) id: string) {
    return this.snippetsService.delete(id);
  }
}
