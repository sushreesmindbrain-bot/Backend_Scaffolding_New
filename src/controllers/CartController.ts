import { Response } from "express";
import * as CartService from "../services/CartServices";
import { AuthRequest } from "../middleware/authMiddleware";

// ===== Add to Cart =====
export const addToCart = async (req: AuthRequest, res: Response) => {
  const { product_id, qnty } = req.body;
  const userId = req.userId!;
  try {
    const cartItem = await CartService.addToCart(userId, product_id, qnty);
    res.json({ message: "Item added to cart", cartItem });
  } catch (err: any) {
    console.error("Controller addToCart error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ===== Get Cart =====
export const getCart = async (req: AuthRequest, res: Response) => {
  const userId = req.userId!;
  try {
    const cartItems = await CartService.getCartItems(userId);
    res.json(cartItems);
  } catch (err: any) {
    console.error("Controller getCart error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ===== Update Cart =====
export const updateCart = async (req: AuthRequest, res: Response) => {
  const { cart_id, qnty } = req.body;

  if (!cart_id || !qnty) {
    return res.status(400).json({ error: "cart_id and qnty are required" });
  }

  try {
    const updatedCart = await CartService.updateCart(cart_id, qnty);
    res.json({ message: "Cart updated", updatedCart });
  } catch (err: any) {
    console.error("Controller updateCart error:", err);
    // Handle case when cart item does not exist
    if (err.message.includes("not found")) {
      return res.status(404).json({ error: err.message });
    }
    res.status(500).json({ error: err.message });
  }
};

// ===== Delete Cart =====
export const deleteCart = async (req: AuthRequest, res: Response) => {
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
  } catch (err: any) {
    console.error("Controller deleteCart error:", err);
    if (err.message.includes("not found")) {
      return res.status(404).json({ error: err.message });
    }
    res.status(500).json({ error: err.message });
  }
};
