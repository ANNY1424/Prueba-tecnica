import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { SingersService } from './singers.service';
import { CreateSingerDto } from './dto/create-singer.dto';
import { UpdateSingerDto } from './dto/update-singer.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('singers')
@UseGuards(JwtAuthGuard)
export class SingersController {
  constructor(private readonly singersService: SingersService) {}

  @Get()
  findAll() {
    return this.singersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.singersService.findOne(id);
  }

  @Post()
  create(@Body() createSingerDto: CreateSingerDto) {
    return this.singersService.create(createSingerDto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSingerDto: UpdateSingerDto,
  ) {
    return this.singersService.update(id, updateSingerDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    this.singersService.remove(id);
    return { message: 'Singer deleted successfully' };
  }

  @Post('query')
  queryByNaturalLanguage(@Body('query') query: string) {
    return this.singersService.queryByNaturalLanguage(query);
  }
}
