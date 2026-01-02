import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { authController } from './auth.controller';
import { UserModule } from 'src/modules/user/user.module';

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    UserModule, // <-- must be inside imports
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.getOrThrow('JWT_SECRET'),
        signOptions: { expiresIn: '1d' },
      }),
    }),
  ],
  controllers: [authController],
  providers: [AuthService, JwtStrategy], // UsersService is now provided by UsersModule
  exports: [AuthService],
})
export class AuthModule {}
