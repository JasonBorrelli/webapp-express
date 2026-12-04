-- DropForeignKey
ALTER TABLE `game` DROP FOREIGN KEY `game_categoryId_fkey`;

-- AlterTable
ALTER TABLE `game` ADD COLUMN `image` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `Game` ADD CONSTRAINT `Game_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `Category`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
