const express = require("express");
const userRouter = express.Router();
const { verifyAccesstoken } = require("../middleware/auth.middleware");

const userController = require("../controller/user.controller");

userRouter.post("/invite/guest/",verifyAccesstoken,userController.inviteGuest);
userRouter.post("/invite/accept/:token",userController.acceptInvite);
userRouter.post("/invite/group-invite/",userController.groupInvite);
userRouter.post("/invite/accept-group-invite/:token/:group",userController.acceptGroupinvite);
userRouter.post("/group/create-group/",verifyAccesstoken,userController.createGroup);
userRouter.post("/group/create-group-invitelink/",verifyAccesstoken,userController.createGroupLink);
userRouter.post("/group/create-expense",verifyAccesstoken,userController.createExpense);
userRouter.post("/group/edit-group/:id",verifyAccesstoken,userController.editGroupdetails);
userRouter.post("/group/delete-group/:id",verifyAccesstoken,userController.removeGroup);
userRouter.post("/group/delete-expense/:id",verifyAccesstoken,userController.removeExpense);
userRouter.get("/all-expenses",verifyAccesstoken,userController.getUserExpenses);
userRouter.get("/group-expenses/:group_id",verifyAccesstoken,userController.getGroupexpense);
userRouter.post("/expense/status/:split_id",verifyAccesstoken,userController.markAsPaid);
userRouter.post("/edit-expense/:expense_id",verifyAccesstoken,userController.editExpense);
userRouter.get("/simplify-debts",verifyAccesstoken,userController.simplifyDebts);
userRouter.post("/:group_name",userController.redirectGroupLink);

//Dynamic Form Routes
userRouter.post("/user/add-employee",userController.addEmployee);
userRouter.post("/user/add-friend",userController.addFriend);


module.exports = userRouter;

