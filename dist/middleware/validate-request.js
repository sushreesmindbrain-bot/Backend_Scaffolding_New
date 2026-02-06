"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = validateRequest;
function validateRequest(schema) {
    return async function validator(req, res, next) {
        const validated = await schema.validateAsync(req.body, {
            abortEarly: false,
        });
        req.body = validated;
        next();
    };
}
//# sourceMappingURL=validate-request.js.map