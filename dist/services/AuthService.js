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
exports.logout = exports.login = exports.signup = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("../config"));
const authRepository = __importStar(require("../data/repositories/AuthRepository"));
const AppError_1 = __importDefault(require("../errors/AppError"));
const CustomError_1 = __importDefault(require("../errors/CustomError"));
const generateAccessToken = (id, username) => {
    try {
        return jsonwebtoken_1.default.sign({ id, username }, config_1.default.jwtAccessSecret, {
            expiresIn: "15m",
        });
    }
    catch (error) {
        throw AppError_1.default.internal("Failed to generate security token.");
    }
};
const generateRefreshToken = (id) => {
    try {
        return jsonwebtoken_1.default.sign({ id }, config_1.default.jwtRefreshSecret, { expiresIn: "7d" });
    }
    catch (error) {
        throw AppError_1.default.internal("Failed to generate security token.");
    }
};
const signup = async (data) => {
    try {
        const existingUser = await authRepository.getAdminByUsername(data.username);
        if (existingUser) {
            throw AppError_1.default.badRequest("Username already exists. Please choose another one.");
        }
        const existingEmail = await authRepository.getAdminByEmail(data.email);
        if (existingEmail) {
            throw AppError_1.default.badRequest("An account with this email already exists.");
        }
        const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
        const adminData = {
            ...data,
            password: hashedPassword,
        };
        return await authRepository.createAdmin(adminData);
    }
    catch (error) {
        if (error instanceof CustomError_1.default)
            throw error;
        const errorMessage = error instanceof Error ? error.message : String(error);
        if (errorMessage.includes("admin_type") &&
            errorMessage.includes("Data truncated")) {
            throw AppError_1.default.badRequest("Invalid admin type provided. Please use SUPERADMIN, ADMIN, or MANAGER.");
        }
        throw AppError_1.default.internal("We encountered an error while creating your account. Please try again later.");
    }
};
exports.signup = signup;
const login = async (username, password, ipAddress, userAgent) => {
    try {
        const admin = await authRepository.getAdminByUsername(username);
        if (!admin) {
            throw AppError_1.default.unauthorized("Invalid username or password.");
        }
        const isPasswordValid = await bcryptjs_1.default.compare(password, admin.password);
        if (!isPasswordValid) {
            throw AppError_1.default.unauthorized("Invalid username or password.");
        }
        const accessToken = generateAccessToken(admin.id, admin.username);
        const refreshToken = generateRefreshToken(admin.id);
        // Update tokens and login history
        await authRepository.updateAdminTokens(admin.id, accessToken, refreshToken);
        await authRepository.createLoginHistory({
            adminId: admin.id,
            ipAddress,
            userAgent,
        });
        return {
            admin: {
                id: admin.id,
                username: admin.username,
                firstName: admin.firstName,
                lastName: admin.lastName,
            },
            tokens: {
                accessToken,
                refreshToken,
            },
        };
    }
    catch (error) {
        if (error instanceof CustomError_1.default)
            throw error;
        throw AppError_1.default.internal("An error occurred during login. Please try again later.");
    }
};
exports.login = login;
const logout = async (adminId) => {
    try {
        const latestHistory = await authRepository.getLatestLoginHistory(adminId);
        if (latestHistory) {
            await authRepository.updateLogoutTime(latestHistory.id);
        }
        await authRepository.updateAdminTokens(adminId, "", "");
    }
    catch (error) {
        if (error instanceof CustomError_1.default)
            throw error;
        throw AppError_1.default.internal("An error occurred during logout.");
    }
};
exports.logout = logout;
//# sourceMappingURL=AuthService.js.map