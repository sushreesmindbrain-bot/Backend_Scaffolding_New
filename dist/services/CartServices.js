"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCart = exports.updateCart = exports.getCartItems = exports.addToCart = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
// ===== Add to Cart =====
const addToCart = async (userId, productId, quantity) => {
    try {
        // Check if product exists
        const product = await prisma.product.findUnique({
            where: { product_id: productId },
        });
        if (!product)
            throw new Error("Product not found");
        // Upsert cart item (increment if exists)
        const cartItem = await prisma.cartItem.upsert({
            where: { userId_productId: { userId, productId } },
            update: { quantity: { increment: quantity } },
            create: { userId, productId, quantity },
            include: { product: true },
        });
        return cartItem;
    }
    catch (error) {
        console.error("Add to cart error:", error);
        throw error;
    }
};
exports.addToCart = addToCart;
// ===== Get Cart Items =====
const getCartItems = async (userId) => {
    try {
        return await prisma.cartItem.findMany({
            where: { userId, isDeleted: false },
            include: { product: true },
        });
    }
    catch (error) {
        console.error("Get cart items error:", error);
        throw error;
    }
};
exports.getCartItems = getCartItems;
// ===== Update Cart Item =====
const updateCart = async (cartId, quantity) => {
    // 1️⃣ Check if cart item exists
    const existingCart = await prisma.cartItem.findUnique({
        where: { cartId },
    });
    if (!existingCart) {
        throw new Error(`Cart item with id ${cartId} not found`);
    }
    // 2️⃣ Update quantity
    const updatedCart = await prisma.cartItem.update({
        where: { cartId },
        data: { quantity },
        include: { product: true },
    });
    return updatedCart;
};
exports.updateCart = updateCart;
// ===== Delete Cart Item (Soft Delete) =====
const deleteCart = async (cartId) => {
    try {
        // Soft delete using updateMany (safe, won't throw if row doesn't exist)
        const result = await prisma.cartItem.updateMany({
            where: { cartId, isDeleted: false },
            data: { isDeleted: true },
        });
        if (result.count === 0) {
            throw new Error(`Cart item with id ${cartId} not found or already deleted`);
        }
        // Return confirmation
        return { cartId, deleted: true };
    }
    catch (error) {
        console.error("Delete cart error:", error);
        throw error;
    }
};
exports.deleteCart = deleteCart;
//# sourceMappingURL=CartServices.js.map