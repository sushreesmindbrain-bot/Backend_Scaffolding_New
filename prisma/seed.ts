import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();

/**
 * SEED USERS
 */
async function seedUsers(count = 5) {
  console.log("👤 Seeding users...");

  const users = Array.from({ length: count }).map(() => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    return {
      firstName,
      lastName,
      mobile: `9${faker.string.numeric(9)}`, // Indian mobile
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      address: faker.location.city(),
      age: faker.number.int({ min: 18, max: 60 }),
      status: "1",
      otp: "111111",
      otpExpiry: new Date(Date.now() + 5 * 60 * 1000),
      insertUser: "seed",
      insertDate: new Date().toISOString(),
    };
  });

  await prisma.user.createMany({ data: users, skipDuplicates: true });
  console.log("✅ Users seeded");
}

/**
 * SEED PRODUCTS
 */
async function seedProducts(count = 5) {
  console.log("📦 Seeding products...");

  const products = Array.from({ length: count }).map(() => ({
    itemName: faker.commerce.productName(),
    itemCode: faker.string.alphanumeric(8).toUpperCase(),
    brandName: faker.company.name(),
    saleRate: faker.number.float({ min: 500, max: 5000, fractionDigits: 2 }),
    status: "1",
    insertUser: "seed",
    insertDate: new Date().toISOString(),
  }));

  await prisma.product.createMany({ data: products, skipDuplicates: true });
  console.log("✅ Products seeded");
}

/**
 * SEED CART
 */
async function seedCart() {
  console.log("🛒 Seeding cart items...");

  const users = await prisma.user.findMany();
  const products = await prisma.product.findMany();

  if (!users.length || !products.length) {
    console.log("⚠️ No users or products found, skipping cart seed");
    return;
  }

  type CartItemType = {
    userId: number;
    productId: number;
    quantity: number;
    createdBy: number;
    updatedBy: number;
    isDeleted: boolean;
  };

  const cartItems: CartItemType[] = [];

  users.forEach((user) => {
    // Each user gets 1-3 random products
    const selectedProducts = faker.helpers.shuffle(products).slice(0, faker.number.int({ min: 1, max: 3 }));

    selectedProducts.forEach((product) => {
      cartItems.push({
        userId: user.user_id,        // match your DB field
        productId: product.product_id,
        quantity: faker.number.int({ min: 1, max: 5 }),
        createdBy: 1,
        updatedBy: 1,
        isDeleted: false,
      });
    });
  });

  // Upsert to avoid duplicates (assuming unique constraint on userId + productId)
  for (const item of cartItems) {
    await prisma.cartItem.upsert({
      where: { userId_productId: { userId: item.userId, productId: item.productId } },
      update: { quantity: item.quantity, updatedBy: 1 },
      create: item,
    });
  }

  console.log("✅ Cart items seeded");
}

/**
 * MAIN
 */
async function main() {
  await seedUsers();
  await seedProducts();
  await seedCart();
}

main()
  .catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// async function seedUsers() {
//   console.log("👤 Seeding users...");

//   await prisma.user.createMany({
//     data: [
//       {
//         firstName: "John",
//         lastName: "Doe",
//         mobile: "9876543210",
//         email: "john@example.com",
//         address: "Bangalore",
//         age: 28,
//         status: "1",
//         otp: "111111",
//         otpExpiry: new Date(Date.now() + 5 * 60 * 1000), // 5 min
//         insertUser: "seed",
//         insertDate: new Date().toISOString(),
//       },
//       {
//         firstName: "Jane",
//         lastName: "Smith",
//         mobile: "9123456789",
//         email: "jane@example.com",
//         address: "Mumbai",
//         age: 26,
//         status: "1",
//         otp: "111111",
//         otpExpiry: new Date(Date.now() + 5 * 60 * 1000),
//         insertUser: "seed",
//         insertDate: new Date().toISOString(),
//       },
//     ],
//     skipDuplicates: true,
//   });

//   console.log("✅ Users seeded");
// }

// async function seedProducts() {
//   console.log("📦 Seeding products...");

//   await prisma.product.createMany({
//     data: [
//       {
//         itemName: "T-Shirt",
//         itemCode: "TSHIRT001",
//         brandName: "Nike",
//         saleRate: 999,
//         status: "1",
//         insertUser: "seed",
//         insertDate: new Date().toISOString(),
//       },
//       {
//         itemName: "Jeans",
//         itemCode: "JEANS001",
//         brandName: "Levis",
//         saleRate: 1999,
//         status: "1",
//         insertUser: "seed",
//         insertDate: new Date().toISOString(),
//       },
//     ],
//     skipDuplicates: true,
//   });

//   console.log("✅ Products seeded");
// }

// async function seedCart() {
//   console.log("🛒 Seeding cart items...");

//   const users = await prisma.user.findMany();
//   const products = await prisma.product.findMany();

//   if (!users.length || !products.length) {
//     console.log("⚠️ No users or products found, skipping cart seed");
//     return;
//   }

//   const cartItems = [
//     { userId: users[0].user_id, productId: products[0].product_id, quantity: 2 },
//     { userId: users[0].user_id, productId: products[1].product_id, quantity: 1 },
//     { userId: users[1].user_id, productId: products[0].product_id, quantity: 3 },
//   ];

//   for (const item of cartItems) {
//     await prisma.cartItem.upsert({
//       where: {
//         userId_productId: {
//           userId: item.userId,
//           productId: item.productId,
//         },
//       },
//       update: {
//         quantity: item.quantity,
//         updatedBy: 1,
//       },
//       create: {
//         userId: item.userId,
//         productId: item.productId,
//         quantity: item.quantity,
//         isDeleted: false,
//         createdBy: 1,
//         updatedBy: 1,
//       },
//     });
//   }

//   console.log("✅ Cart items seeded");
// }

// async function main() {
//   await seedUsers();
//   await seedProducts();
//   await seedCart();
// }

// main()
//   .catch((err) => {
//     console.error("❌ Seed failed:", err);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });

/* =======================
     COUPONS
  ======================== */
//   console.log("🎟 Seeding coupons...");

//   const couponIds: number[] = [];

//   for (let i = 1; i <= 5; i++) {
//     const coupon = await prisma.x6_app_coupon_code.create({
//       data: {
//         name: `SAVE${faker.number.int({ min: 10, max: 50 })}`,
//         description: faker.lorem.sentence(),
//         terms_conditions: faker.lorem.sentences(2),
//         valid_category: "All",
//         valid_brand: "All",
//         valid_edition: "Standard",
//         valid_item: "Any",
//         valid_price: faker.number.float({ min: 100, max: 500, precision: 0.01 }),
//         valid_date: faker.date.future(),
//         issued_qnty: faker.number.int({ min: 100, max: 500 }),
//         received_qnty: faker.number.int({ min: 10, max: 100 }),
//         user_qnty: faker.number.int({ min: 1, max: 5 }),
//         created_by: admin.id,
//         updated_by: admin.id,
//       },
//     });

//     couponIds.push(coupon.id);
//   }

//   console.log("✅ Coupons seeded");

//   /* =======================
//      USER COUPONS
//   ======================== */
//   console.log("👤 Assigning coupons to users...");

//   await prisma.x7_app_users_coupon_code.create({
//     data: {
//       user_id: user.id,
//       coupon_id: faker.helpers.arrayElement(couponIds),
//       status: faker.helpers.arrayElement(["0", "1"]),
//       created_by: user.id,
//       updated_by: user.id,
//     },
//   });

//   console.log("✅ Coupons assigned to user");

//   /* =======================
//      ORDERS
//   ======================== */
//   console.log("🛒 Seeding orders...");

//   for (let i = 0; i < 5; i++) {
//     const orderCode = `ORD-${faker.string.alphanumeric(8).toUpperCase()}`;

//     const total = faker.number.float({ min: 200, max: 2000, precision: 0.01 });
//     const discount = faker.number.float({ min: 10, max: 100, precision: 0.01 });
//     const delivery = faker.number.float({ min: 20, max: 50, precision: 0.01 });
//     const tax = faker.number.float({ min: 5, max: 100, precision: 0.01 });

//     await prisma.x8_app_orders_master.create({
//       data: {
//         order_id: orderCode,
//         user_id: user.id,
//         total_amount: total,
//         discounted_amount: discount,
//         del_charge_amount: delivery,
//         tax_amount_b_coins: tax,
//         net_amount_payment_mode: "Online",
//         created_by: user.id,
//         updated_by: user.id,
//       },
//     });

//     /* ORDER ITEMS */
//     const itemCount = faker.number.int({ min: 1, max: 3 });

//     for (let j = 0; j < itemCount; j++) {
//       const rate = faker.number.float({ min: 100, max: 1000, precision: 0.01 });
//       const gstPercent = 18;
//       const gstRate = (rate * gstPercent) / 100;
//       const couponPrice = faker.number.float({ min: 0, max: 50, precision: 0.01 });

//       await prisma.x9_app_order_details.create({
//         data: {
//           order_id: orderCode,
//           user_id: user.id,
//           product_id: faker.number.int({ min: 1, max: 10 }),
//           rate,
//           gst_rate: gstRate,
//           gst_percent: gstPercent,
//           coupon_price: couponPrice,
//           net_amount: rate + gstRate - couponPrice,
//           created_by: user.id,
//           updated_by: user.id,
//         },
//       });
//     }

//     /* ORDER STATUS */
//     await prisma.x10_app_order_status.create({
//       data: {
//         product_id: 1,
//         user_id: user.id,
//         order_status: faker.helpers.arrayElement([
//           "PLACED",
//           "PACKED",
//           "OUT_FOR_DELIVERY",
//           "DELIVERED",
//         ]),
//         status: "1",
//         created_by: user.id,
//         updated_by: user.id,
//       },
//     });

//     /* PAYMENT */
//     await prisma.x11_app_payment_details.create({
//       data: {
//         order_id: orderCode,
//         payment_mode: faker.helpers.arrayElement([
//           "UPI",
//           "CARD",
//           "COD",
//           "NET_BANKING",
//         ]),
//         payment_details: faker.lorem.sentence(),
//         created_by: user.id,
//         updated_by: user.id,
//       },
//     });
//   }

//   console.log("✅ Orders seeded successfully");
// }

// main()
//   .catch((e) => {
//     console.error("❌ Seeding failed:", e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//     console.log("🔌 Prisma disconnected");
//  });
