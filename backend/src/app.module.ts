import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { SingersModule } from './singers/singers.module';

@Module({
  imports: [AuthModule, SingersModule],
})
export class AppModule {}
