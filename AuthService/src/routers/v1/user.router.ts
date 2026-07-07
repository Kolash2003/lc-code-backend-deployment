import { Router } from "express";
import { getProfile, updateProfile, getSolvedProblems, markProblemSolved } from "../../controllers/user.controller";
import { requireAuth } from "../../middlewares/auth.middleware";
import { validateRequestBody } from "../../validators";
import { updateProfileSchema } from "../../validators/auth.validator";

const userRouter = Router();

// All user routes require authentication
userRouter.use(requireAuth);

userRouter.get("/me", getProfile);
userRouter.put("/me", validateRequestBody(updateProfileSchema), updateProfile);
userRouter.get("/me/solved", getSolvedProblems);
userRouter.post("/me/solved", markProblemSolved);

export default userRouter;
