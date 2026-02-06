"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.add = add;
exports.getErrorMessage = getErrorMessage;
exports.getPaginationParameters = getPaginationParameters;
const config_1 = __importDefault(require("./config"));
function add(a, b) {
    return a + b;
}
function getErrorMessage(error) {
    if (error instanceof Error) {
        return error.message;
    }
    if (error && typeof error === "object" && "message" in error) {
        return String(error.message);
    }
    if (typeof error === "string") {
        return error;
    }
    return "An error occurred";
}
function getPaginationParameters(req) {
    const page = parseInt(req.query.page, 10);
    const perPage = parseInt(req.query.perPage, 10);
    const validPage = isNaN(page) || page < 1 ? 1 : page;
    const validPerPage = isNaN(perPage) || perPage < 1 ? config_1.default.defaultPageSize : perPage;
    const limit = validPerPage;
    const offset = (validPage - 1) * validPerPage;
    return {
        page: validPage,
        perPage: validPerPage,
        limit,
        offset,
    };
}
//# sourceMappingURL=utils.js.map