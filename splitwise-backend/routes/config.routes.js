const express = require("express");
const configRouter = express.Router();

const configController = require("../controller/config.controller");

configRouter.post("/config/add-configdetails",configController.addFieldConfig);
configRouter.get("/config/get-config/:model_name",configController.getConfig);

module.exports = configRouter;