import { Request, Response } from "express";
import * as orderService from "../services/orderService";

/**
 * POST /create
 */
export const createOrder = async (req: Request, res: Response) => {
  try {
    const order = await orderService.createOrder(req.body);
    res.status(201).json(order);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET /get/:orderId
 */
export const getOrder = async (req: Request, res: Response) => {
  try {
    const orderId = String(req.params.orderId); // ✅ FIX
    const order = await orderService.getOrder(orderId);
    res.json(order);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};

/**
 * PATCH /status/:productId
 */
export const updateStatus = async (req: Request, res: Response) => {
  try {
    const order_detail_id = Number(req.params.productId);
    const { order_status, status } = req.body;

    // Pass all 3 arguments
    const result = await orderService.updateStatus(
      order_detail_id,
      order_status,
      status,
    );

    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * GET /track/:orderId
 */
export const trackOrder = async (req: Request, res: Response) => {
  try {
    const orderId = String(req.params.orderId); // ✅ FIX
    const statusHistory = await orderService.trackOrder(orderId);
    res.json(statusHistory);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};

/**
 * PATCH /cancel/:orderId
 */
export const cancelOrder = async (req: Request, res: Response) => {
  try {
    const orderId = String(req.params.orderId); // ✅ FIX
    const result = await orderService.cancelOrder(orderId);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
