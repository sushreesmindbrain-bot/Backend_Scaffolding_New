"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLatestLoginHistory = exports.updateLogoutTime = exports.createLoginHistory = exports.updateAdminTokens = exports.createAdmin = exports.getAdminByEmail = exports.getAdminByUsername = void 0;
const prisma_client_1 = __importDefault(require("../../prisma-client"));
const getAdminByUsername = async (username) => {
    return prisma_client_1.default.admin.findUnique({
        where: { username },
    });
};
exports.getAdminByUsername = getAdminByUsername;
const getAdminByEmail = async (email) => {
    return prisma_client_1.default.admin.findUnique({
        where: { email },
    });
};
exports.getAdminByEmail = getAdminByEmail;
const createAdmin = async (data) => {
    return prisma_client_1.default.admin.create({
        data,
    });
};
exports.createAdmin = createAdmin;
const updateAdminTokens = async (adminId, accessToken, refreshToken) => {
    return prisma_client_1.default.admin.update({
        where: { id: adminId },
        data: { accessToken, refreshToken },
    });
};
exports.updateAdminTokens = updateAdminTokens;
const createLoginHistory = async (data) => {
    return prisma_client_1.default.adminLoginHistory.create({
        data,
    });
};
exports.createLoginHistory = createLoginHistory;
const updateLogoutTime = async (historyId) => {
    return prisma_client_1.default.adminLoginHistory.update({
        where: { id: historyId },
        data: { logoutTime: new Date() },
    });
};
exports.updateLogoutTime = updateLogoutTime;
const getLatestLoginHistory = async (adminId) => {
    return prisma_client_1.default.adminLoginHistory.findFirst({
        where: { adminId, logoutTime: null },
        orderBy: { loginTime: "desc" },
    });
};
exports.getLatestLoginHistory = getLatestLoginHistory;
//# sourceMappingURL=AuthRepository.js.map