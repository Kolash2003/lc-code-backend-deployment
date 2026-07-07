import mongoose, { Document, Schema } from "mongoose";

export interface IProblemSolved extends Document {
    userId: string;
    problemId: string;
    createdAt: Date;
    updatedAt: Date;
}

const problemSolvedSchema: Schema = new Schema<IProblemSolved>(
    {
        userId: {
            type: String,
            required: true,
            index: true
        },
        problemId: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

// A user can only solve a problem once
problemSolvedSchema.index({ userId: 1, problemId: 1 }, { unique: true });

export const ProblemSolved = mongoose.model<IProblemSolved>("ProblemSolved", problemSolvedSchema);
