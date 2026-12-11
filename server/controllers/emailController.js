import Email from "../models/Email.js";
import transporter from "../config/mail.js";

export const sendEmail = async (req, res) => {
  try {
    const { subject, body, recipients } = req.body;
    if (!subject || !body || !Array.isArray(recipients) || recipients.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide subject, body and recipients",
      });
    }
    const emailRecord = await Email.create({
      subject,
      body,
      recipients,
      status: "Pending",
    });
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: recipients,
        subject: subject,
        text: body,
      });

      emailRecord.status = "Sent";
      await emailRecord.save();
      res.status(200).json({
        success: true,
        message: "Emails sent successfully!",
      });
    } catch (mailError) {
      console.error("Nodemailer Error:", mailError);
      emailRecord.status = "Failed";
      await emailRecord.save();
      res.status(500).json({
        success: false,
        message: mailError.message,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getEmailHistory = async (req, res) => {
  try {
    const emails = await Email.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      emails,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteEmail = async (req, res) => {
  try {
    const { id } = req.params;
    const email = await Email.findByIdAndDelete(id);
    if (!email) {
      return res.status(404).json({
        success: false,
        message: "Email not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Email deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
