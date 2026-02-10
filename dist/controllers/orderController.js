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
exports.cancelOrder = exports.trackOrder = exports.updateStatus = exports.getOrder = exports.createOrder = void 0;
const orderService = __importStar(require("../services/orderService"));
/**
 * POST /create
 */
const createOrder = async (req, res) => {
    try {
        const order = await orderService.createOrder(req.body);
        res.status(201).json(order);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createOrder = createOrder;
/**
 * GET /get/:orderId
 */
const getOrder = async (req, res) => {
    try {
        const orderId = String(req.params.orderId); // ✅ FIX
        const order = await orderService.getOrder(orderId);
        res.json(order);
    }
    catch (error) {
        res.status(404).json({ message: error.message });
    }
};
exports.getOrder = getOrder;
/**
 * PATCH /status/:productId
 */
const updateStatus = async (req, res) => {
    try {
        const order_detail_id = Number(req.params.productId);
        const { order_status, status } = req.body;
        // Pass all 3 arguments
        const result = await orderService.updateStatus(order_detail_id, order_status, status);
        res.json(result);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.updateStatus = updateStatus;
/**
 * GET /track/:orderId
 */
const trackOrder = async (req, res) => {
    try {
        const orderId = String(req.params.orderId); // ✅ FIX
        const statusHistory = await orderService.trackOrder(orderId);
        res.json(statusHistory);
    }
    catch (error) {
        res.status(404).json({ message: error.message });
    }
};
exports.trackOrder = trackOrder;
/**
 * PATCH /cancel/:orderId
 */
const cancelOrder = async (req, res) => {
    try {
        const orderId = String(req.params.orderId); // ✅ FIX
        const result = await orderService.cancelOrder(orderId);
        res.json(result);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.cancelOrder = cancelOrder;
//# sourceMappingURL=orderController.js.map