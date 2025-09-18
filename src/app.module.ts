import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatatanModule } from './catatan/catatan.module';

@Module({
  imports: [CatatanModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
