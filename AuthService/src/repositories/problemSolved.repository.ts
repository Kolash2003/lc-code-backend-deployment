import { IProblemSolved, ProblemSolved } from "../models/problemSolved.model";

export interface IProblemSolvedRepository {
    create(data: Partial<IProblemSolved>): Promise<IProblemSolved>;
    findByUserId(userId: string): Promise<IProblemSolved[]>;
    findByUserAndProblem(userId: string, problemId: string): Promise<IProblemSolved | null>;
    deleteByUserAndProblem(userId: string, problemId: string): Promise<boolean>;
}

export class ProblemSolvedRepository implements IProblemSolvedRepository {

    async create(data: Partial<IProblemSolved>): Promise<IProblemSolved> {
        return ProblemSolved.create(data);
    }

    async findByUserId(userId: string): Promise<IProblemSolved[]> {
        return ProblemSolved.find({ userId }).sort({ createdAt: -1 });
    }

    async findByUserAndProblem(userId: string, problemId: string): Promise<IProblemSolved | null> {
        return ProblemSolved.findOne({ userId, problemId });
    }

    async deleteByUserAndProblem(userId: string, problemId: string): Promise<boolean> {
        const result = await ProblemSolved.findOneAndDelete({ userId, problemId });
        return result !== null;
    }
}
