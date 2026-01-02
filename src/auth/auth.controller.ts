import { Body, Controller, Post } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { AuthService } from "./auth.service";
import { RegisterUserDto } from "src/modules/user/dto/user.dto";
import { LoginUserDto } from "src/modules/user/dto/login.dto";
import { Public } from "src/modules/common/decorator/public.decorator";

@ApiTags('auth')
@Controller('auth')
export class authController{
    constructor(
        private readonly authService:AuthService
    ){}

    @Public()
    @Post('register')
    @ApiOperation({ summary: 'Register a new user' })
    @ApiResponse({ status: 201, description: 'User registered successfully' })
    @ApiResponse({ status: 400, description: 'Bad request' })
    register(@Body()RegisterUserDto:RegisterUserDto){
        return this.authService.register(RegisterUserDto);
    }

    @Public()
    @Post('login')
    @ApiOperation({ summary: 'Login user' })
    @ApiResponse({ status: 200, description: 'Login successful, returns JWT token' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
     login(@Body()LoginUserDto:LoginUserDto){
        return this.authService.login(LoginUserDto);
    }
}
