import { BadRequestException, Injectable, UnauthorizedException } from "@nestjs/common";
import * as bcrypt from 'bcryptjs';
import { JwtService } from "@nestjs/jwt";
import { UserService } from "src/modules/user/user.service";
import { RegisterUserDto } from "src/modules/user/dto/user.dto";
import { LoginUserDto } from "src/modules/user/dto/login.dto";

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ) {}

    // Register method
    async register(registerUserDto: RegisterUserDto) {
        const exists = await this.userService.findUserByEmail(registerUserDto.email);
        if (exists) throw new BadRequestException("Email already exists");

        const hashedPassword = await bcrypt.hash(registerUserDto.password, 10);
        const user = await this.userService.register({
            ...registerUserDto,
            password: hashedPassword,
        });

        const { password, ...userWithoutPassword } = user;
        return {
            message: 'User registered successfully',
            user: userWithoutPassword,
        };
    }

    // Login method
    async login(loginUserDto: LoginUserDto) {
        const exists = await this.userService.findUserByEmail(loginUserDto.email);
        if (!exists) throw new UnauthorizedException("Email not found");

        const check = await bcrypt.compare(loginUserDto.password, exists.password);
        if (!check) throw new UnauthorizedException("Invalid credentials");

        const token = await this.jwtService.signAsync({
            sub: exists.id,
            email: exists.email,
            role: exists.role,
        });

       return {
        message: 'Login successful',
        token,
        user: {
            id: exists.id,
            name: exists.name,
            email: exists.email,
            role: exists.role,
        }
    };
}
}
