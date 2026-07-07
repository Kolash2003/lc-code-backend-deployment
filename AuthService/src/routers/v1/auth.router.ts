import { Router } from "express";
import { register, login } from "../../controllers/auth.controller";
import { validateAuthRequest } from "../../middlewares/auth.middleware";
import { validateRequestBody } from "../../validators";
import { registerSchema, loginSchema } from "../../validators/auth.validator";

const authRouter = Router();

authRouter.post("/register", validateRequestBody(registerSchema), register);
authRouter.post("/login", validateRequestBody(loginSchema), login);

// Internal endpoint for Nginx auth_request subrequest
authRouter.get("/validate", validateAuthRequest);

export default authRouter;
