import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ApiConfigurationService {
  constructor(private readonly configService: ConfigService) {}

  
}
