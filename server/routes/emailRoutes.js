
import express from "express";

import {
  sendEmail,
  getEmailHistory,
} from "../controllers/emailController.js";

const router = express.Router();

router.post("/send", sendEmail);
router.get("/history", getEmailHistory);

export default router;
