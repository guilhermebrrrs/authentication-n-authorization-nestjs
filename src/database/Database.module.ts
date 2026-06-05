import { Module } from '@nestjs/common';
import { databaseProvider } from 'src/database';

@Module({
  exports: [databaseProvider],
  providers: [databaseProvider],
})
export class DatabaseModule {}
