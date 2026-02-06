import prisma from "../prisma-client";
import { Prisma } from "@prisma/client";

// GET ALL PRODUCTS
export const getProducts = async () => {
  return prisma.product.findMany();
};

// GET PRODUCT BY ID (product_id is UNIQUE)
export const getProductById = async (product_id: number) => {
  return prisma.product.findUnique({
    where: { product_id },
  });
};

// CREATE PRODUCT
export const createProduct = async (data: Prisma.ProductCreateInput) => {
  return prisma.product.create({
    data,
  });
};

// UPDATE PRODUCT
export const updateProduct = async (
  product_id: number, // <-- updated
  data: Prisma.ProductUpdateInput,
) => {
  return prisma.product.update({
    where: { product_id },
    data,
  });
};

// DELETE PRODUCT
export const deleteProduct = async (product_id: number) => {
  return prisma.product.delete({
    where: { product_id },
  });
};
