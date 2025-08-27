import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, UploadedFiles, UseGuards } from '@nestjs/common';
import { UploadService } from './upload.service';
import { CreateUploadDto, CreateUploadFilesDto } from './dto/create-upload.dto';
import { UpdateUploadDto } from './dto/update-upload.dto';
import { AnyFilesInterceptor, FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { storage } from '@app/utils/filestorage';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserOnlyGuard } from '@app/guards/user-only.guard';
import { AdminOnlyGuard } from '@app/guards/admin-only.guard';

@ApiTags('文件上传')
@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) { }


  @Post('sample')
  @ApiOperation({
    description: '',
    summary: '单文件上传(取回前缀加上BaseUrl即可)'
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: '文件',
    type: CreateUploadDto,
  })
  @UseGuards(UserOnlyGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: storage
    })
  )
  uploadFile(@UploadedFile() file: Express.Multer.File, @Body() body) {
    console.log('body', body);
    console.log('file', file);
    return { filekey: '/file/' + file.filename }
  }

  @Post('mutilple')
  @ApiOperation({
    description: '',
    summary: '多文件上传(取回前缀加上BaseUrl即可)'
  })
  @UseGuards(UserOnlyGuard)
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: '文件s',
    type: CreateUploadFilesDto,
  })
  @UseInterceptors(
    FilesInterceptor('files', 3, {
      storage: storage
    }),
  )
  uploadFiles(
    @UploadedFiles() files: Array<Express.Multer.File>,
    @Body() body,
  ) {
    console.log('body', body);
    console.log('files', files);

    return { fileskey: files.map((file) => '/file/' + file.filename) }
  }


  @Post('adminsample')
  @ApiOperation({
    description: '',
    summary: 'admin单文件上传'
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: '文件',
    type: CreateUploadDto,
  })
  @UseGuards(AdminOnlyGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: storage
    })
  )
  uploadAdminFile(@UploadedFile() file: Express.Multer.File, @Body() body) {
    console.log('body', body);
    console.log('file', file);
    return { filekey: '/file/' + file.filename }
  }

  @Post('adminmutilple')
  @ApiOperation({
    description: '',
    summary: 'admin多文件上传'
  })
  @UseGuards(AdminOnlyGuard)
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: '文件s',
    type: CreateUploadFilesDto,
  })
  @UseInterceptors(
    FilesInterceptor('files', 3, {
      storage: storage
    }),
  )
  uploadAdminFiles(
    @UploadedFiles() files: Array<Express.Multer.File>,
    @Body() body,
  ) {
    console.log('body', body);
    console.log('files', files);

    return { fileskey: files.map((file) => '/file/' + file.filename) }
  }

}
