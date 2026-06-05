import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ApiConfigurationService } from 'src/configuration';
import { CredentialsController } from 'src/credentials';
import { DatabaseModule } from 'src/database';
import { LoginController } from 'src/login';
import { SignUpModule } from 'src/signup/SignUp.module';

@Module({
  controllers: [CredentialsController, LoginController],
  imports: [
    ConfigModule.forRoot({
      envFilePath:
        process.env.NODE_END === 'development'
          ? './env.development'
          : './env.production',
      isGlobal: true,
    }),
    DatabaseModule,
    SignUpModule,
  ],
  providers: [ApiConfigurationService],
})
export class ApplicationModule {}
