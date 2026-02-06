"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyOtp = exports.login = exports.signup = void 0;
const userRepository = __importStar(require("../data/repositories/UserRepository"));
const AppError_1 = __importDefault(require("../errors/AppError"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../config"));
/**
 * SIGNUP
 */
const signup = async (data) => {
    const mobile = data.phone;
    // check mobile
    const existingMobile = await userRepository.getUserByMobile(mobile);
    if (existingMobile) {
        throw AppError_1.default.conflict("Mobile number already registered.");
    }
    // check email (if provided)
    if (data.email) {
        const existingEmail = await userRepository.getUserByEmail(data.email);
        if (existingEmail) {
            throw AppError_1.default.conflict("Email already registered.");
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
exports.signup = signup;
/**
 * LOGIN (OTP)
 */
const login = async (phone) => {
    const user = await userRepository.getUserByMobile(phone);
    if (!user) {
        throw AppError_1.default.notFound("User not found with this mobile number.");
    }
    return {
        message: "OTP sent successfully.",
        mobile: user.mobile,
        otp: "111111", // demo OTP for testing
    };
};
exports.login = login;
/**
 * VERIFY OTP
 */
const verifyOtp = async (phone, otp) => {
    if (otp !== "111111") {
        throw AppError_1.default.unauthorized("Invalid OTP.");
    }
    const user = await userRepository.getUserByMobile(phone);
    if (!user) {
        throw AppError_1.default.notFound("User not found.");
    }
    const accessToken = jsonwebtoken_1.default.sign({ id: user.user_id, mobile: user.mobile }, config_1.default.jwtAccessSecret, { expiresIn: "1h" });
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
exports.verifyOtp = verifyOtp;
//# sourceMappingURL=UserService.js.map