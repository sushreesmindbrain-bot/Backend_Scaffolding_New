import express, { Router } from "express";
import health from "./health";
import authRouter from "./auth";
import userRouter from "./user";
import cartRouter from "../v1/cartRouter";
import productRouter from "../v1/productRouter";
import orderRouter from "../v1/OrderRouter";
const v1: Router = express.Router();

v1.use("/health", health);
v1.use("/auth", authRouter);
v1.use("/users", userRouter);
v1.use("/cart", cartRouter);
v1.use("/products", productRouter);
v1.use("/orders", orderRouter);

export default v1;
