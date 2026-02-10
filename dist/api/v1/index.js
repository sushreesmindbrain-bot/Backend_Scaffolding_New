"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const health_1 = __importDefault(require("./health"));
const auth_1 = __importDefault(require("./auth"));
const user_1 = __importDefault(require("./user"));
const cartRouter_1 = __importDefault(require("../v1/cartRouter"));
const productRouter_1 = __importDefault(require("../v1/productRouter"));
const OrderRouter_1 = __importDefault(require("../v1/OrderRouter"));
const v1 = express_1.default.Router();
v1.use("/health", health_1.default);
v1.use("/auth", auth_1.default);
v1.use("/users", user_1.default);
v1.use("/cart", cartRouter_1.default);
v1.use("/products", productRouter_1.default);
v1.use("/orders", OrderRouter_1.default);
exports.default = v1;
//# sourceMappingURL=index.js.map