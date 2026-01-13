import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { SignInDto } from './dto/sign-in.dto';
import { JwtService } from '@nestjs/jwt';
import { SignUpDto } from './dto/sign-up.dto';
import * as bcrypt from "bcrypt"

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async signIn(signInDto: SignInDto): Promise<{ access_token: string }> {
        const user = await this.usersService.findOneUser(signInDto.username);
        if (!user || user.password !== signInDto.password) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload = { sub: user.id, username: user.username };
        const accessToken = await this.jwtService.signAsync(payload);

        return {
            access_token: accessToken,
        };
    }

    async register(signUpDto: SignUpDto) {
        const user = await this.usersService.findOneUser(signUpDto.username)
        if (user) {
            throw new BadRequestException('User already exists');
        }

        const hashedPassword = await bcrypt.hash(signUpDto.password, 10)

        const newUser = this.usersService.createUser({
            name: signUpDto.name,
            username: signUpDto.username,
            password: hashedPassword
        })

        return newUser

    }
}
