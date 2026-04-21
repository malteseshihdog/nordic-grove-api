"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KlarnaModule = void 0;
const common_1 = require("@nestjs/common");
const klarna_controller_1 = require("./klarna.controller");
const klarna_service_1 = require("./klarna.service");
let KlarnaModule = class KlarnaModule {
};
exports.KlarnaModule = KlarnaModule;
exports.KlarnaModule = KlarnaModule = __decorate([
    (0, common_1.Module)({
        controllers: [klarna_controller_1.KlarnaController],
        providers: [klarna_service_1.KlarnaService],
        exports: [klarna_service_1.KlarnaService],
    })
], KlarnaModule);
//# sourceMappingURL=klarna.module.js.map