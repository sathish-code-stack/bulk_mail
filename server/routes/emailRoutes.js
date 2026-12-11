import express from "express";

import {
  sendEmail,
  getEmailHistory,
  deleteEmail,
} from "../controllers/emailController.js";

const router = express.Router();
router.post("/send", sendEmail);
router.get("/history", getEmailHistory);
router.delete("/:id", deleteEmail);

export default router;