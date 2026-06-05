import { Module } from '@nestjs/common';
import { SignUpController } from 'src/signup';

@Module({
  controllers: [SignUpController],
})
export class SignUpModule {}
