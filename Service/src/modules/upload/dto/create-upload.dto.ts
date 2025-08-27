import { FileValidator } from "@nestjs/common";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, ValidateNested } from "class-validator";

export class CreateUploadDto {
  @ApiProperty({ type: 'string', format: 'binary' })
  file: any;
}



export class CreateUploadFilesDto {
  @ApiProperty({ type: 'array', items: { type: 'string', format: 'binary' } })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FileValidator)
  files: Express.Multer.File[];
}


