import express from "express";
import * as userController from "../../controllers/UserController";
import validateRequest from "../../middleware/validate-request";
import Joi from "joi";

const router = express.Router();

// --------------------
// JOI SCHEMAS
// --------------------

// Signup: fullname, email, phone
const signupSchema = Joi.object({
  fullname: Joi.string().min(3).max(100).required().messages({
    "string.empty": "Fullname is required",
    "string.min": "Fullname must be at least 3 characters",
    "string.max": "Fullname must be less than 100 characters",
  }),
  email: Joi.string().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Invalid email format",
  }),
  phone: Joi.string().min(10).max(15).required().messages({
    "string.empty": "Phone number is required",
    "string.min": "Phone number must be at least 10 digits",
    "string.max": "Phone number must be less than 15 digits",
  }),
});

// Login: phone
const loginSchema = Joi.object({
  phone: Joi.string().min(10).max(15).required(),
});

// Verify OTP: phone + otp
const verifyOtpSchema = Joi.object({
  phone: Joi.string().min(10).max(15).required(),
  otp: Joi.string().length(6).required(),
});

// --------------------
// ROUTES
// --------------------

// POST /v1/users/signup
router.post("/signup", validateRequest(signupSchema), userController.signup);

// POST /v1/users/login
router.post("/login", validateRequest(loginSchema), userController.login);

// POST /v1/users/verify-otp
router.post(
  "/verify-otp",
  validateRequest(verifyOtpSchema),
  userController.verifyOtp,
);

export default router;
