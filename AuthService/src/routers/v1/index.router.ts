import { Router } from "express";
import authRouter from "./auth.router";
import userRouter from "./user.router";
import playlistRouter from "./playlist.router";

const v1Router = Router();

v1Router.use("/auth", authRouter);
v1Router.use("/users", userRouter);
v1Router.use("/playlists", playlistRouter);

export default v1Router;
