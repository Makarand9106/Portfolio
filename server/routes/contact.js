const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// @route   POST /api/contact
// @desc    Submit a contact form message
// @access  Public
router.post("/", async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: "Please provide name, email, and message.",
      });
    }

    // Create contact entry
    const contact = await Contact.create({
      name,
      email,
      subject: subject || "",
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message sent successfully! I'll get back to you soon.",
      data: contact,
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        error: messages.join(", "),
      });
    }
    next(error);
  }
});

module.exports = router;
