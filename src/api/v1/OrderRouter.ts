import { Router } from "express";
import * as orderController from "../../controllers/orderController";

const router = Router();

router.post("/create", orderController.createOrder);
router.get("/get/:orderId", orderController.getOrder);
router.patch("/status/:productId", orderController.updateStatus);
router.get("/track/:orderId", orderController.trackOrder);
router.patch("/cancel/:orderId", orderController.cancelOrder);

export default router;
