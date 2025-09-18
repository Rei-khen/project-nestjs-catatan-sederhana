import { Module } from '@nestjs/common';
import { CatatanController } from './catatan.controller';

@Module({
  controllers: [CatatanController]
})
export class CatatanModule {}
