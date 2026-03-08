import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { TAGS } from 'src/constants/tags';

@Schema({ timestamps: true, versionKey: false })
export class Snippet extends Document {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, trim: true })
  content: string;

  @Prop({ type: [String], enum: TAGS, default: ['Other'] })
  tag: string[];

  @Prop({ type: String, enum: ['Link', 'Note', 'Command'], required: true })
  type: string;
}

export const SnippetSchema = SchemaFactory.createForClass(Snippet);

SnippetSchema.index(
  { title: 'text', content: 'text' },
  {
    name: 'SnippetTextIndex',
    weights: { title: 10, content: 5 },
  },
);

SnippetSchema.index({ tag: 1 });
