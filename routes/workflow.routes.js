import { Router } from "express";
import { sendReminders } from "../controllers/worflow.controller.js";

const workflowRouter = Router();

workflowRouter.post('/subscription/reminder', sendReminders);

export default workflowRouter;