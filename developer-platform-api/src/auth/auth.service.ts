import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { compare, hash } from "bcryptjs";
import type { LoginDto } from "./dto/login.dto";
import type { RegisterDto } from "./dto/register.dto";
import { UsersService } from "../users/users.service";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    // Validate role-specific required fields
    if (dto.role === "recruiter") {
      if (!dto.companyName) {
        throw new Error("Company name is required for recruiter registration");
      }
      if (!dto.jobTitle) {
        throw new Error("Job title is required for recruiter registration");
      }
    }

    const passwordHash = await hash(dto.password, 10);
    const user = await this.usersService.create({
      name: dto.name,
      email: dto.email,
      passwordHash,
      role: dto.role,
    });

    // Log registration for audit trail
    console.log(`User registered with role: ${user.role}`, {
      userId: user.id,
      email: user.email,
      role: user.role,
      timestamp: new Date().toISOString(),
    });

    // Issue access token so the client is authenticated immediately after registration
    const accessToken = await this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
      },
      {
        secret: this.configService.get<string>("JWT_SECRET", "dev-local-secret"),
        expiresIn: Number(
          this.configService.get<string>("JWT_EXPIRES_IN_SECONDS", "86400"),
        ),
      },
    );

    return {
      success: true,
      message: "Registration successful.",
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);

    if (!user) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const isValidPassword = await compare(dto.password, user.passwordHash);

    if (!isValidPassword) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const accessToken = await this.jwtService.signAsync(
      {
        sub: user.id,
        email: user.email,
        role: user.role,
      },
      {
        secret: this.configService.get<string>("JWT_SECRET", "dev-local-secret"),
        expiresIn: Number(
          this.configService.get<string>("JWT_EXPIRES_IN_SECONDS", "86400"),
        ),
      },
    );

    return {
      accessToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
