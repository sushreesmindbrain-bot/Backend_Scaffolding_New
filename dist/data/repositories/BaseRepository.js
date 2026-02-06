"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
class BaseRepository {
    constructor() {
        this.defaultLimit = 10;
        this.defaultOffset = 0;
        this.client = new client_1.PrismaClient();
    }
    getClient() {
        return this.client;
    }
}
exports.default = BaseRepository;
//# sourceMappingURL=BaseRepository.js.map