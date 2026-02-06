import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// ===== Add to Cart =====
export const addToCart = async (
  userId: number,
  productId: number,
  quantity: number,
) => {
  try {
    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { product_id: productId },
    });
    if (!product) throw new Error("Product not found");

    // Upsert cart item (increment if exists)
    const cartItem = await prisma.cartItem.upsert({
      where: { userId_productId: { userId, productId } },
      update: { quantity: { increment: quantity } },
      create: { userId, productId, quantity },
      include: { product: true },
    });

    return cartItem;
  } catch (error: any) {
    console.error("Add to cart error:", error);
    throw error;
  }
};

// ===== Get Cart Items =====
export const getCartItems = async (userId: number) => {
  try {
    return await prisma.cartItem.findMany({
      where: { userId, isDeleted: false },
      include: { product: true },
    });
  } catch (error: any) {
    console.error("Get cart items error:", error);
    throw error;
  }
};

// ===== Update Cart Item =====
export const updateCart = async (cartId: number, quantity: number) => {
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

// ===== Delete Cart Item (Soft Delete) =====
export const deleteCart = async (cartId: number) => {
  try {
    // Soft delete using updateMany (safe, won't throw if row doesn't exist)
    const result = await prisma.cartItem.updateMany({
      where: { cartId, isDeleted: false },
      data: { isDeleted: true },
    });

    if (result.count === 0) {
      throw new Error(
        `Cart item with id ${cartId} not found or already deleted`,
      );
    }

    // Return confirmation
    return { cartId, deleted: true };
  } catch (error: any) {
    console.error("Delete cart error:", error);
    throw error;
  }
};
