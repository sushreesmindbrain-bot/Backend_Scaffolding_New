import { Router } from "express";
import * as CartController from "../../controllers/CartController";
import { authenticateJWT } from "../../middleware/authMiddleware";

const router = Router();

router.post("/addtocart", authenticateJWT, CartController.addToCart);
router.get("/", authenticateJWT, CartController.getCart);
router.put("/updatecart", authenticateJWT, CartController.updateCart);
router.delete("/deletecart", authenticateJWT, CartController.deleteCart);

export default router;
