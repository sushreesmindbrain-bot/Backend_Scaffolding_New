import prisma from "../../prisma-client";
import { User, Prisma } from "@prisma/client";

// CREATE USER
export const createUser = async (
  data: Prisma.UserCreateInput
): Promise<User> => {
  return prisma.user.create({ data });
};

// GET BY ID
export const getUserById = async (
  user_id: number
): Promise<User | null> => {
  return prisma.user.findUnique({
    where: { user_id },
  });
};

// GET BY MOBILE
export const getUserByMobile = async (
  mobile: string
): Promise<User | null> => {
  return prisma.user.findFirst({
    where: { mobile },
  });
};

// GET BY EMAIL
export const getUserByEmail = async (
  email: string
): Promise<User | null> => {
  return prisma.user.findFirst({
    where: { email },
  });
};

// LIST ALL USERS
export const listAllUsers = async (): Promise<User[]> => {
  return prisma.user.findMany({
    orderBy: {
      insertDate: "desc",
    },
  });
};

// UPDATE USER
export const updateUser = async (
  user_id: number,
  data: Prisma.UserUpdateInput
): Promise<User> => {
  return prisma.user.update({
    where: { user_id },
    data,
  });
};

// DELETE USER
export const deleteUser = async (user_id: number): Promise<User> => {
  return prisma.user.delete({
    where: { user_id },
  });
};
