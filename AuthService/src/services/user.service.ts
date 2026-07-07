import logger from "../config/logger.config";
import { IUser } from "../models/user.model";
import { ProblemSolvedRepository, IProblemSolvedRepository } from "../repositories/problemSolved.repository";
import { UserRepository, IUserRepository } from "../repositories/user.repository";
import { NotFoundError } from "../utils/errors/app.error";

export interface IUserService {
    getProfile(userId: string): Promise<IUser>;
    updateProfile(userId: string, data: Partial<IUser>): Promise<IUser>;
    getSolvedProblems(userId: string): Promise<string[]>;
    markProblemSolved(userId: string, problemId: string): Promise<void>;
}

export class UserService implements IUserService {
    private userRepository: IUserRepository;
    private problemSolvedRepository: IProblemSolvedRepository;

    constructor() {
        this.userRepository = new UserRepository();
        this.problemSolvedRepository = new ProblemSolvedRepository();
    }

    async getProfile(userId: string): Promise<IUser> {
        const user = await this.userRepository.findById(userId);
        if (!user) {
            throw new NotFoundError("User not found");
        }
        return user;
    }

    async updateProfile(userId: string, data: Partial<IUser>): Promise<IUser> {
        const user = await this.userRepository.updateById(userId, data);
        if (!user) {
            throw new NotFoundError("User not found");
        }
        logger.info(`User profile updated: ${userId}`);
        return user;
    }

    async getSolvedProblems(userId: string): Promise<string[]> {
        const solved = await this.problemSolvedRepository.findByUserId(userId);
        return solved.map(s => s.problemId);
    }

    async markProblemSolved(userId: string, problemId: string): Promise<void> {
        const existing = await this.problemSolvedRepository.findByUserAndProblem(userId, problemId);
        if (existing) {
            // Already marked as solved, no-op
            return;
        }
        await this.problemSolvedRepository.create({ userId, problemId });
        logger.info(`Problem ${problemId} marked as solved by user ${userId}`);
    }
}
