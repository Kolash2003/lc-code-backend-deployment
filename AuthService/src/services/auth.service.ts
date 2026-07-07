import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { serverConfig } from "../config";
import logger from "../config/logger.config";
import { IUser } from "../models/user.model";
import { UserRepository, IUserRepository } from "../repositories/user.repository";
import { ConflictError, UnauthorizedError } from "../utils/errors/app.error";

export interface IAuthService {
    register(data: { email: string; password: string; username?: string; firstName?: string; lastName?: string; role?: string }): Promise<{ user: IUser; token: string }>;
    login(email: string, password: string): Promise<{ user: IUser; token: string }>;
}

export class AuthService implements IAuthService {
    private userRepository: IUserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    private generateToken(user: IUser): string {
        return jwt.sign(
            {
                userId: user._id!.toString(),
                email: user.email,
                role: user.role
            },
            serverConfig.JWT_SECRET as string,
            { expiresIn: serverConfig.JWT_EXPIRES_IN as any }
        );
    }

    async register(data: {
        email: string;
        password: string;
        username?: string;
        firstName?: string;
        lastName?: string;
        role?: string;
    }): Promise<{ user: IUser; token: string }> {

        // Check if user already exists
        const existingUser = await this.userRepository.findByEmail(data.email);
        if (existingUser) {
            throw new ConflictError("User with this email already exists");
        }

        if (data.username) {
            const existingUsername = await this.userRepository.findByUsername(data.username);
            if (existingUsername) {
                throw new ConflictError("Username already taken");
            }
        }

        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(data.password, saltRounds);

        const user = await this.userRepository.create({
            ...data,
            role: data.role as any,
            password: hashedPassword
        });

        const token = this.generateToken(user);

        logger.info(`User registered: ${user.email}`);
        return { user, token };
    }

    async login(email: string, password: string): Promise<{ user: IUser; token: string }> {
        // Find user and include password for comparison
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new UnauthorizedError("Invalid email or password");
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedError("Invalid email or password");
        }

        const token = this.generateToken(user);

        logger.info(`User logged in: ${user.email}`);
        return { user, token };
    }
}
