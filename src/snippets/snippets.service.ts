import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Snippet } from './schema/snippet.schema';
import { Model } from 'mongoose';
import { CreateUpdateSnippetDto } from './dto/create-update-snippet.dto';

@Injectable()
export class SnippetsService {
  constructor(
    @InjectModel(Snippet.name) private readonly snippetModel: Model<Snippet>,
  ) {}

  async getAll(page = 1, limit = 10, q?: string, tag?: string) {
    const skip = (page - 1) * limit;
    const query = this.snippetModel.find();

    if (q) {
      query.or([
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
      ]);
    }

    if (tag) {
      query.where('tag').equals(tag);
    }

    const [totalSnippets, snippets] = await Promise.all([
      query.clone().countDocuments(),
      query.skip(skip).limit(limit).sort({ updatedAt: -1 }),
    ]);

    const totalPages = Math.ceil(totalSnippets / limit);

    return { page, limit, totalSnippets, totalPages, snippets };
  }

  async getOne(id: string) {
    const snippet = await this.snippetModel.findById(id);
    if (!snippet) throw new NotFoundException('Snippet not found');
    return snippet;
  }

  async create(dto: CreateUpdateSnippetDto) {
    return this.snippetModel.create(dto);
  }

  async update(id: string, dto: CreateUpdateSnippetDto) {
    const snippet = await this.snippetModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!snippet) throw new NotFoundException('Snippet not found');
    return snippet;
  }

  async delete(id: string) {
    const snippet = await this.snippetModel.findByIdAndDelete(id);
    if (!snippet) throw new NotFoundException('Snippet not found');
    return snippet;
  }
}
