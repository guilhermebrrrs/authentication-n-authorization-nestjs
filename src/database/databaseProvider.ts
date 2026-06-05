import { ClassProvider } from '@nestjs/common';
import { DevelopmentDatabaseService } from './Database.development.service';
import { DatabaseService } from './Database.service';

export const databaseProvider: ClassProvider = {
  provide: 'DatabaseService',
  useClass:
    process.env.NODE_END === 'development'
      ? DevelopmentDatabaseService
      : DatabaseService,
};
