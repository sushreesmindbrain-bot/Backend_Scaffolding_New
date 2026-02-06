import * as userRepository from "../data/repositories/UserRepository";
import AppError from "../errors/AppError";
import jwt from "jsonwebtoken";
import config from "../config";

/**
 * SIGNUP
 */
export const signup = async (data: {
  fullname?: string;
  email?: string;
  phone: string;
}) => {
  const mobile = data.phone;

  // check mobile
  const existingMobile = await userRepository.getUserByMobile(mobile);
  if (existingMobile) {
    throw AppError.conflict("Mobile number already registered.");
  }

  // check email (if provided)
  if (data.email) {
    const existingEmail = await userRepository.getUserByEmail(data.email);
    if (existingEmail) {
      throw AppError.conflict("Email already registered.");
    }
  }

  // split fullname
  const [firstName, ...rest] = (data.fullname || "").split(" ");
  const lastName = rest.join(" ");

  return userRepository.createUser({
    firstName,
    lastName,
    email: data.email,
    mobile,
  });
};

/**
 * LOGIN (OTP)
 */
export const login = async (phone: string) => {
  const user = await userRepository.getUserByMobile(phone);
  if (!user) {
    throw AppError.notFound("User not found with this mobile number.");
  }

  return {
    message: "OTP sent successfully.",
    mobile: user.mobile,
    otp: "111111", // demo OTP for testing
  };
};

/**
 * VERIFY OTP
 */
export const verifyOtp = async (phone: string, otp: string) => {
  if (otp !== "111111") {
    throw AppError.unauthorized("Invalid OTP.");
  }

  const user = await userRepository.getUserByMobile(phone);
  if (!user) {
    throw AppError.notFound("User not found.");
  }

  const accessToken = jwt.sign(
    { id: user.user_id, mobile: user.mobile },
    config.jwtAccessSecret,
    { expiresIn: "1h" },
  );

  return {
    message: "OTP verified successfully.",
    user: {
      id: user.user_id,
      fullName: `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim(),
      email: user.email,
      mobile: user.mobile,
    },
    accessToken,
  };
};
