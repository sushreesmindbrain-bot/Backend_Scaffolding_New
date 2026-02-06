"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getProductById = exports.getProducts = void 0;
const prisma_client_1 = __importDefault(require("../prisma-client"));
// GET ALL PRODUCTS
const getProducts = async () => {
    return prisma_client_1.default.product.findMany();
};
exports.getProducts = getProducts;
// GET PRODUCT BY ID (product_id is UNIQUE)
const getProductById = async (product_id) => {
    return prisma_client_1.default.product.findUnique({
        where: { product_id },
    });
};
exports.getProductById = getProductById;
// CREATE PRODUCT
const createProduct = async (data) => {
    return prisma_client_1.default.product.create({
        data,
    });
};
exports.createProduct = createProduct;
// UPDATE PRODUCT
const updateProduct = async (product_id, // <-- updated
data) => {
    return prisma_client_1.default.product.update({
        where: { product_id },
        data,
    });
};
exports.updateProduct = updateProduct;
// DELETE PRODUCT
const deleteProduct = async (product_id) => {
    return prisma_client_1.default.product.delete({
        where: { product_id },
    });
};
exports.deleteProduct = deleteProduct;
//# sourceMappingURL=productService.js.map