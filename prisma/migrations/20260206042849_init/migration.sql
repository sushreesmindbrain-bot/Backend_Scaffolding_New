-- CreateTable
CREATE TABLE `Admin` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `firstName` VARCHAR(191) NULL,
    `lastName` VARCHAR(191) NULL,
    `fullname` VARCHAR(191) NULL,
    `role` ENUM('SUPERADMIN', 'ADMIN', 'MANAGER') NOT NULL DEFAULT 'MANAGER',
    `accessToken` TEXT NULL,
    `refreshToken` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Admin_username_key`(`username`),
    UNIQUE INDEX `Admin_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AdminLoginHistory` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `adminId` INTEGER NOT NULL,
    `ipAddress` VARCHAR(191) NULL,
    `userAgent` VARCHAR(191) NULL,
    `loginTime` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `logoutTime` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `aa1_user_db` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `fullname` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `aa1_user_db_email_key`(`email`),
    UNIQUE INDEX `aa1_user_db_phone_key`(`phone`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `UserActivityLog` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NULL,
    `adminId` INTEGER NOT NULL,
    `action` VARCHAR(191) NOT NULL,
    `details` TEXT NOT NULL,
    `timestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `caa1_shop_stock_item_db` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `bar_code` VARCHAR(191) NULL,
    `stoct_update_date` DATETIME(3) NULL,
    `shop_id` INTEGER NULL,
    `party_id` INTEGER NULL,
    `edition` VARCHAR(191) NULL,
    `item_id` INTEGER NULL,
    `item_name` VARCHAR(191) NULL,
    `item_code` VARCHAR(191) NULL,
    `brand_id` VARCHAR(191) NULL,
    `brand_name` VARCHAR(191) NULL,
    `brand_code` VARCHAR(191) NULL,
    `design_id` INTEGER NULL,
    `design_name` VARCHAR(191) NULL,
    `color_id` INTEGER NULL,
    `color_name` VARCHAR(191) NULL,
    `fabric_id` INTEGER NULL,
    `fabric_name` VARCHAR(191) NULL,
    `cat_id` INTEGER NULL,
    `cat_namr` VARCHAR(191) NULL,
    `unit_id` INTEGER NULL,
    `unit_name` VARCHAR(191) NULL,
    `gstper` DOUBLE NULL,
    `pur_rate` DOUBLE NULL,
    `mrp_rate` DOUBLE NULL,
    `sale_rate` DOUBLE NULL,
    `markupamt` DOUBLE NULL,
    `entry_meter` DOUBLE NULL,
    `entry_qty` DOUBLE NULL,
    `entry_return_meter` DOUBLE NULL,
    `entry_return_qty` DOUBLE NULL,
    `qty` DOUBLE NULL,
    `issue_meter` DOUBLE NULL,
    `issue_qty` DOUBLE NULL,
    `issue_return_meter` DOUBLE NULL,
    `issue_return_qty` DOUBLE NULL,
    `transfer_return_qty` DOUBLE NULL,
    `cur_meter` DOUBLE NULL DEFAULT 0,
    `cur_qty` DOUBLE NULL DEFAULT 0,
    `status` VARCHAR(191) NULL DEFAULT '1',
    `item_remarks` VARCHAR(191) NULL,
    `bll_comment` VARCHAR(191) NULL,
    `indate` DATETIME(3) NULL,
    `insert_date` DATETIME(3) NULL,
    `insert_user` VARCHAR(191) NULL,
    `update_date` DATETIME(3) NULL,
    `update_user` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `x5_app_cart` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `productId` INTEGER NOT NULL,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `x5_app_cart_userId_productId_key`(`userId`, `productId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `AdminLoginHistory` ADD CONSTRAINT `AdminLoginHistory_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `Admin`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `UserActivityLog` ADD CONSTRAINT `UserActivityLog_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `Admin`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `x5_app_cart` ADD CONSTRAINT `x5_app_cart_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `aa1_user_db`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `x5_app_cart` ADD CONSTRAINT `x5_app_cart_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `caa1_shop_stock_item_db`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
