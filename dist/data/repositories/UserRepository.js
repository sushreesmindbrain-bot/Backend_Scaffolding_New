"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.listAllUsers = exports.getUserByEmail = exports.getUserByMobile = exports.getUserById = exports.createUser = void 0;
const prisma_client_1 = __importDefault(require("../../prisma-client"));
// CREATE USER
const createUser = async (data) => {
    return prisma_client_1.default.user.create({ data });
};
exports.createUser = createUser;
// GET BY ID
const getUserById = async (user_id) => {
    return prisma_client_1.default.user.findUnique({
        where: { user_id },
    });
};
exports.getUserById = getUserById;
// GET BY MOBILE
const getUserByMobile = async (mobile) => {
    return prisma_client_1.default.user.findFirst({
        where: { mobile },
    });
};
exports.getUserByMobile = getUserByMobile;
// GET BY EMAIL
const getUserByEmail = async (email) => {
    return prisma_client_1.default.user.findFirst({
        where: { email },
    });
};
exports.getUserByEmail = getUserByEmail;
// LIST ALL USERS
const listAllUsers = async () => {
    return prisma_client_1.default.user.findMany({
        orderBy: {
            insertDate: "desc",
        },
    });
};
exports.listAllUsers = listAllUsers;
// UPDATE USER
const updateUser = async (user_id, data) => {
    return prisma_client_1.default.user.update({
        where: { user_id },
        data,
    });
};
exports.updateUser = updateUser;
// DELETE USER
const deleteUser = async (user_id) => {
    return prisma_client_1.default.user.delete({
        where: { user_id },
    });
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=UserRepository.js.map