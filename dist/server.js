"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createServer = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const config_1 = __importDefault(require("./config"));
const v1_1 = __importDefault(require("./api/v1"));
const error_handler_1 = __importDefault(require("./middleware/error-handler"));
const morgan_middleware_1 = __importDefault(require("./middleware/morgan-middleware"));
const createServer = () => {
    const app = (0, express_1.default)();
    app
        .disable("x-powered-by")
        .use(morgan_middleware_1.default)
        .use(express_1.default.urlencoded({ extended: true }))
        .use(express_1.default.json())
        .use((0, cors_1.default)());
    // Health check
    app.get("/health", (req, res) => {
        res.json({ ok: true, environment: config_1.default.env });
    });
    // API v1 routes
    app.use("/v1", v1_1.default);
    // Global error handler
    app.use(error_handler_1.default);
    return app;
};
exports.createServer = createServer;
//# sourceMappingURL=server.js.map