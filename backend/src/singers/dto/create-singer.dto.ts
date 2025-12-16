import { IsString, IsInt, Min, IsNotEmpty } from 'class-validator';

export class CreateSingerDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsInt()
  @Min(1)
  edad: number;

  @IsString()
  @IsNotEmpty()
  generoMusical: string;
}
