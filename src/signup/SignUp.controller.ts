import { Body, Controller, Post } from '@nestjs/common';
import { SignUpDto } from 'src/signup/dto';

@Controller()
export class SignUpController {
  @Post('/signup')
  public async signIn(@Body() signUpDto: SignUpDto) {}
}
