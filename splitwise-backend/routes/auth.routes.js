const express = require("express");
const authRouter = express.Router();

const authController = require("../controller/auth.controller");

authRouter.post("/auth/register",authController.postRegisteruser);
authRouter.post("/auth/login",authController.postLoginuser);
authRouter.post("/auth/refresh", authController.refreshAccesstoken);
authRouter.post("/auth/logout",authController.postLogoutuser);
authRouter.post("/auth/forgotpassword",authController.forgotPassword);
authRouter.post("/auth/reset-password/:token",authController.resetPassword);

module.exports = authRouter;