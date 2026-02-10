"use strict";
// import { PrismaClient } from "@prisma/client";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelOrder = exports.trackOrder = exports.updateStatus = exports.getOrder = exports.createOrder = void 0;
// const prisma = new PrismaClient();
// interface OrderItem {
//   product_id: number;
//   rate: number;
//   gst_rate: number;
//   gst_percent: number;
//   coupon_price: number;
//   net_amount: number;
// }
// interface CreateOrderData {
//   user_id: number;
//   items: OrderItem[];
//   total_amount: number;
//   discounted_amount: number;
//   del_charge_amount: number;
//   tax_amount_b_coins: number;
//   net_amount_payment_mode: string;
// }
// /**
//  * 1️⃣ CREATE ORDER
//  */
// export const createOrder = async (data: CreateOrderData) => {
//   const {
//     user_id,
//     items,
//     total_amount,
//     discounted_amount,
//     del_charge_amount,
//     tax_amount_b_coins,
//     net_amount_payment_mode,
//   } = data;
//   const order_id = "ORD" + Date.now();
//   const order = await prisma.orderMaster.create({
//     data: {
//       order_id,
//       user_id,
//       total_amount,
//       discounted_amount,
//       del_charge_amount,
//       tax_amount_b_coins,
//       net_amount_payment_mode,
//       orderDetails: {
//         create: items.map((item) => ({
//           product_id: item.product_id,
//           rate: item.rate,
//           gst_rate: item.gst_rate,
//           gst_percent: item.gst_percent,
//           coupon_price: item.coupon_price,
//           net_amount: item.net_amount,
//           user_id,
//         })),
//       },
//     },
//     include: { orderDetails: true },
//   });
//   // ✅ Fix: use non-null assertion for order_id
//   for (const detail of order.orderDetails) {
//     await prisma.orderStatus.create({
//       data: {
//         order_id: order.order_id!, // ← THIS FIXES TS2322
//         order_detail_id: detail.id,
//         user_id,
//         order_status: "Pending",
//         status: "1",
//       },
//     });
//   }
//   return order;
// };
// /**
//  * 2️⃣ GET ORDER
//  */
// export const getOrder = async (order_id: string) => {
//   return prisma.orderMaster.findUnique({
//     where: { order_id },
//     include: {
//       orderDetails: { include: { orderStatuses: true } },
//     },
//   });
// };
// /**
//  * 3️⃣ UPDATE ORDER STATUS
//  */
// export const updateStatus = async (
//   order_detail_id: number,
//   order_status: string,
//   status: string,
// ) => {
//   return prisma.orderStatus.updateMany({
//     where: { order_detail_id },
//     data: { order_status, status },
//   });
// };
// /**
//  * 4️⃣ TRACK ORDER
//  */
// export const trackOrder = async (order_id: string) => {
//   return prisma.orderMaster.findUnique({
//     where: { order_id },
//     include: {
//       orderDetails: { include: { orderStatuses: true } },
//     },
//   });
// };
// /**
//  * 5️⃣ CANCEL ORDER
//  */
// export const cancelOrder = async (order_id: string) => {
//   const order = await prisma.orderMaster.findUnique({
//     where: { order_id },
//     include: { orderDetails: true },
//   });
//   if (!order) throw new Error("Order not found");
//   for (const item of order.orderDetails) {
//     await prisma.orderStatus.updateMany({
//       where: { order_detail_id: item.id },
//       data: { order_status: "Cancelled", status: "0" },
//     });
//   }
//   return { message: "Order cancelled successfully" };
// };
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
/**
 * 1️⃣ CREATE ORDER
 */
const createOrder = async (data) => {
    const { user_id, items, total_amount, discounted_amount, del_charge_amount, tax_amount_b_coins, net_amount_payment_mode, } = data;
    const order_id = "ORD" + Date.now();
    // STEP 1: Create Order + OrderDetails
    const order = await prisma.orderMaster.create({
        data: {
            order_id,
            user_id,
            total_amount,
            discounted_amount,
            del_charge_amount,
            tax_amount_b_coins,
            net_amount_payment_mode,
            orderDetails: {
                create: items.map((item) => ({
                    product_id: item.product_id,
                    rate: item.rate,
                    gst_rate: item.gst_rate,
                    gst_percent: item.gst_percent,
                    coupon_price: item.coupon_price,
                    net_amount: item.net_amount,
                    user_id,
                })),
            },
        },
        include: { orderDetails: true },
    });
    // STEP 2: Create OrderStatus for each detail using enum
    for (const detail of order.orderDetails) {
        await prisma.orderStatus.create({
            data: {
                order_id: order.order_id, // non-null assertion
                order_detail_id: detail.id,
                user_id,
                order_status: "Pending",
                status: client_1.OrderStatusEnum.ONE, // ✅ use enum
            },
        });
    }
    return order;
};
exports.createOrder = createOrder;
/**
 * 2️⃣ GET ORDER
 */
const getOrder = async (order_id) => {
    return prisma.orderMaster.findUnique({
        where: { order_id },
        include: {
            orderDetails: { include: { orderStatuses: true } },
        },
    });
};
exports.getOrder = getOrder;
/**
 * 3️⃣ UPDATE ORDER STATUS
 */
const updateStatus = async (order_detail_id, order_status, status) => {
    return prisma.orderStatus.updateMany({
        where: { order_detail_id },
        data: { order_status, status },
    });
};
exports.updateStatus = updateStatus;
/**
 * 4️⃣ TRACK ORDER
 */
const trackOrder = async (order_id) => {
    return prisma.orderMaster.findUnique({
        where: { order_id },
        include: {
            orderDetails: { include: { orderStatuses: true } },
        },
    });
};
exports.trackOrder = trackOrder;
/**
 * 5️⃣ CANCEL ORDER
 */
const cancelOrder = async (order_id) => {
    const order = await prisma.orderMaster.findUnique({
        where: { order_id },
        include: { orderDetails: true },
    });
    if (!order)
        throw new Error("Order not found");
    for (const item of order.orderDetails) {
        await prisma.orderStatus.updateMany({
            where: { order_detail_id: item.id },
            data: {
                order_status: "Cancelled",
                status: client_1.OrderStatusEnum.ZERO, // ✅ use enum
            },
        });
    }
    return { message: "Order cancelled successfully" };
};
exports.cancelOrder = cancelOrder;
//# sourceMappingURL=orderService.js.map