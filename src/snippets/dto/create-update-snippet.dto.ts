import {
  IsString,
  IsArray,
  IsIn,
  MinLength,
  MaxLength,
  ArrayMinSize,
} from 'class-validator';
import { TAGS } from 'src/constants/tags';

export class CreateUpdateSnippetDto {
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  title: string;

  @IsString()
  @MinLength(10)
  @MaxLength(100)
  content: string;

  @IsArray()
  @ArrayMinSize(1)
  @IsIn(TAGS, { each: true })
  tag: string[];

  @IsString()
  @IsIn(['Link', 'Note', 'Command'])
  type: string;
}
