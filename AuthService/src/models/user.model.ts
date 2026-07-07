import mongoose, { Document, Schema } from "mongoose";

export enum UserRole {
    USER = "user",
    ADMIN = "admin"
}

export interface IUser extends Document {
    email: string;
    password: string;
    username?: string;
    firstName?: string;
    lastName?: string;
    imageUrl?: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema: Schema = new Schema<IUser>(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            minlength: 6
        },
        username: {
            type: String,
            unique: true,
            sparse: true,
            trim: true
        },
        firstName: {
            type: String,
            trim: true
        },
        lastName: {
            type: String,
            trim: true
        },
        imageUrl: {
            type: String
        },
        role: {
            type: String,
            enum: Object.values(UserRole),
            default: UserRole.USER
        }
    },
    {
        timestamps: true,
        toJSON: {
            transform(_doc, ret) {
                delete (ret as any).password;
                return ret;
            }
        }
    }
);

export const User = mongoose.model<IUser>("User", userSchema);
