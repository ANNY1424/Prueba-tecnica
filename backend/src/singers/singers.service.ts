import { Injectable, NotFoundException } from '@nestjs/common';
import { Singer } from './entities/singer.entity';
import { CreateSingerDto } from './dto/create-singer.dto';
import { UpdateSingerDto } from './dto/update-singer.dto';

@Injectable()
export class SingersService {
  private singers: Singer[] = [
    { id: 1, nombre: 'Freddie Mercury', edad: 45, generoMusical: 'Rock' },
    { id: 2, nombre: 'Shakira', edad: 47, generoMusical: 'Pop' },
    { id: 3, nombre: 'Bob Marley', edad: 36, generoMusical: 'Reggae' },
    { id: 4, nombre: 'Billie Eilish', edad: 22, generoMusical: 'Pop' },
    { id: 5, nombre: 'Metallica', edad: 40, generoMusical: 'Rock' },
  ];
  private nextId = 6;

  findAll(): Singer[] {
    return this.singers;
  }

  findOne(id: number): Singer {
    const singer = this.singers.find(s => s.id === id);
    if (!singer) {
      throw new NotFoundException(`Singer with ID ${id} not found`);
    }
    return singer;
  }

  create(createSingerDto: CreateSingerDto): Singer {
    const newSinger: Singer = {
      id: this.nextId++,
      ...createSingerDto,
    };
    this.singers.push(newSinger);
    return newSinger;
  }

  update(id: number, updateSingerDto: UpdateSingerDto): Singer {
    const singerIndex = this.singers.findIndex(s => s.id === id);
    if (singerIndex === -1) {
      throw new NotFoundException(`Singer with ID ${id} not found`);
    }
    
    this.singers[singerIndex] = {
      ...this.singers[singerIndex],
      ...updateSingerDto,
    };
    
    return this.singers[singerIndex];
  }

  remove(id: number): void {
    const singerIndex = this.singers.findIndex(s => s.id === id);
    if (singerIndex === -1) {
      throw new NotFoundException(`Singer with ID ${id} not found`);
    }
    this.singers.splice(singerIndex, 1);
  }

  // AI-powered natural language query
  queryByNaturalLanguage(query: string): Singer[] {
    const lowerQuery = query.toLowerCase();
    let results = [...this.singers];

    // Extract genre
    const genres = ['rock', 'pop', 'reggae', 'jazz', 'blues', 'metal', 'rap', 'hip hop', 'country', 'classical'];
    const foundGenre = genres.find(genre => lowerQuery.includes(genre));
    
    if (foundGenre) {
      results = results.filter(s => 
        s.generoMusical.toLowerCase().includes(foundGenre)
      );
    }

    // Extract age conditions
    // Pattern: "mayores de X", "más de X", "over X"
    const olderThanMatch = lowerQuery.match(/(?:mayores?\s+de|m[aá]s\s+de|over)\s+(\d+)/);
    if (olderThanMatch) {
      const age = parseInt(olderThanMatch[1]);
      results = results.filter(s => s.edad > age);
    }

    // Pattern: "menores de X", "menos de X", "under X"
    const youngerThanMatch = lowerQuery.match(/(?:menores?\s+de|menos\s+de|under)\s+(\d+)/);
    if (youngerThanMatch) {
      const age = parseInt(youngerThanMatch[1]);
      results = results.filter(s => s.edad < age);
    }

    // Pattern: "de X años", "edad X", "X years old"
    const exactAgeMatch = lowerQuery.match(/(?:de\s+)?(\d+)\s+(?:a[ñn]os|years)/);
    if (exactAgeMatch) {
      const age = parseInt(exactAgeMatch[1]);
      results = results.filter(s => s.edad === age);
    }

    // Pattern: "entre X y Y años"
    const betweenMatch = lowerQuery.match(/entre\s+(\d+)\s+y\s+(\d+)/);
    if (betweenMatch) {
      const minAge = parseInt(betweenMatch[1]);
      const maxAge = parseInt(betweenMatch[2]);
      results = results.filter(s => s.edad >= minAge && s.edad <= maxAge);
    }

    return results;
  }
}
