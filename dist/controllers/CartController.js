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
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCart = exports.updateCart = exports.getCart = exports.addToCart = void 0;
const CartService = __importStar(require("../services/CartServices"));
// ===== Add to Cart =====
const addToCart = async (req, res) => {
    const { product_id, qnty } = req.body;
    const userId = req.userId;
    try {
        const cartItem = await CartService.addToCart(userId, product_id, qnty);
        res.json({ message: "Item added to cart", cartItem });
    }
    catch (err) {
        console.error("Controller addToCart error:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.addToCart = addToCart;
// ===== Get Cart =====
const getCart = async (req, res) => {
    const userId = req.userId;
    try {
        const cartItems = await CartService.getCartItems(userId);
        res.json(cartItems);
    }
    catch (err) {
        console.error("Controller getCart error:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.getCart = getCart;
// ===== Update Cart =====
const updateCart = async (req, res) => {
    const { cart_id, qnty } = req.body;
    if (!cart_id || !qnty) {
        return res.status(400).json({ error: "cart_id and qnty are required" });
    }
    try {
        const updatedCart = await CartService.updateCart(cart_id, qnty);
        res.json({ message: "Cart updated", updatedCart });
    }
    catch (err) {
        console.error("Controller updateCart error:", err);
        // Handle case when cart item does not exist
        if (err.message.includes("not found")) {
            return res.status(404).json({ error: err.message });
        }
        res.status(500).json({ error: err.message });
    }
};
exports.updateCart = updateCart;
// ===== Delete Cart =====
const deleteCart = async (req, res) => {
    // Get cartId from query params
    const cartId = Number(req.query.cartId);
    if (!cartId || isNaN(cartId)) {
        return res
            .status(400)
            .json({ error: "cartId is required and must be a number" });
    }
    try {
        const deletedCart = await CartService.deleteCart(cartId);
        res.json({ message: "Cart item deleted", deletedCart });
    }
    catch (err) {
        console.error("Controller deleteCart error:", err);
        if (err.message.includes("not found")) {
            return res.status(404).json({ error: err.message });
        }
        res.status(500).json({ error: err.message });
    }
};
exports.deleteCart = deleteCart;
//# sourceMappingURL=CartController.js.map