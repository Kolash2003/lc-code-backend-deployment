import { IUser, User } from "../models/user.model";

export interface IUserRepository {
    create(userData: Partial<IUser>): Promise<IUser>;
    findById(id: string): Promise<IUser | null>;
    findByEmail(email: string): Promise<IUser | null>;
    findByUsername(username: string): Promise<IUser | null>;
    updateById(id: string, data: Partial<IUser>): Promise<IUser | null>;
}

export class UserRepository implements IUserRepository {

    async create(userData: Partial<IUser>): Promise<IUser> {
        const user = await User.create(userData);
        return user;
    }

    async findById(id: string): Promise<IUser | null> {
        return User.findById(id);
    }

    async findByEmail(email: string): Promise<IUser | null> {
        // Need to explicitly select password since toJSON transform removes it
        return User.findOne({ email });
    }

    async findByUsername(username: string): Promise<IUser | null> {
        return User.findOne({ username });
    }

    async updateById(id: string, data: Partial<IUser>): Promise<IUser | null> {
        return User.findByIdAndUpdate(id, data, { new: true });
    }
}
