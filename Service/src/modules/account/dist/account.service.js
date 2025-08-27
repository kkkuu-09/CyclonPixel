"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
exports.__esModule = true;
exports.AccountService = void 0;
var common_1 = require("@nestjs/common");
var sequelize_1 = require("@nestjs/sequelize");
var account_model_1 = require("./account.model");
var sequelize_2 = require("sequelize");
var logger_1 = require("@app/utils/logger");
var app_environment_1 = require("@app/app.environment");
var account_log_model_1 = require("./account.log.model");
var biz_constant_1 = require("@app/constants/biz.constant");
var app_config_1 = require("@app/app.config");
var web3_1 = require("web3");
var logger = logger_1.createLogger({ scope: 'AccountService', time: app_environment_1.isDevEnv });
var AccountService = /** @class */ (function () {
    function AccountService(sequelize, account, accountLog, tradeService, userSevice, lngService) {
        this.sequelize = sequelize;
        this.account = account;
        this.accountLog = accountLog;
        this.tradeService = tradeService;
        this.userSevice = userSevice;
        this.lngService = lngService;
        this.initAdminAccount();
    }
    /**
    * 初始化一个管理员账号用于发放佣金
    *
    */
    AccountService.prototype.initAdminAccount = function () {
        return __awaiter(this, void 0, void 0, function () {
            var admin, user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findOne({ where: { userId: 0, address: "admin" } })];
                    case 1:
                        admin = _a.sent();
                        if (!!admin) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.account.create(account_model_1.DEFAULT_ADMINACCOUNT_PROFILE)];
                    case 2:
                        user = _a.sent();
                        _a.label = 3;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    AccountService.prototype.getAdminAccount = function () {
        return __awaiter(this, void 0, Promise, function () {
            var admin;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findOne({ where: { userId: 0, address: "admin" } })];
                    case 1:
                        admin = _a.sent();
                        if (!admin) {
                            throw new Error('管理员账号不存在');
                        }
                        return [2 /*return*/, admin];
                }
            });
        });
    };
    /**
     * 充值
     * @param userId
     * @param payload
     */
    AccountService.prototype.recharge = function (userId, payload, isCommission) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (payload.total <= 0) {
                            throw '金额不合法';
                        }
                        return [4 /*yield*/, this.sequelize.transaction(function (t) { return __awaiter(_this, void 0, void 0, function () {
                                var transactionHost, account, log;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            transactionHost = { transaction: t };
                                            // let account = await this.account.findOne({ where: { userId } })
                                            // if (!account) {
                                            //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
                                            // }
                                            return [4 /*yield*/, this.checkOrderId(payload, t)];
                                        case 1:
                                            // let account = await this.account.findOne({ where: { userId } })
                                            // if (!account) {
                                            //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
                                            // }
                                            _a.sent();
                                            return [4 /*yield*/, this.account.findOrCreate({
                                                    where: { userId: userId },
                                                    defaults: { userId: userId, balance: 0 },
                                                    transaction: t
                                                })];
                                        case 2:
                                            account = (_a.sent())[0];
                                            return [4 /*yield*/, account.increment('balance', { by: payload.total, transaction: t })];
                                        case 3:
                                            _a.sent();
                                            return [4 /*yield*/, this.accountLog.create({
                                                    userId: userId,
                                                    type: isCommission ? biz_constant_1.AccountLogTypes.Commission : biz_constant_1.AccountLogTypes.Recharge,
                                                    total: payload.total,
                                                    adminId: payload.adminId
                                                }, transactionHost)];
                                        case 4:
                                            log = _a.sent();
                                            return [2 /*return*/, log.id];
                                    }
                                });
                            }); })];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    /**
     * 交易充值
     * @param userId
     * @param payload
     */
    AccountService.prototype.tradeRecharge = function (fromUser, toUser, payload, isCommission) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (payload.total <= 0) {
                            throw '金额不合法';
                        }
                        return [4 /*yield*/, this.sequelize.transaction(function (t) { return __awaiter(_this, void 0, void 0, function () {
                                var transactionHost, account, adminAccount, log;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            transactionHost = { transaction: t };
                                            return [4 /*yield*/, this.checkOrderId(payload, t)];
                                        case 1:
                                            _a.sent();
                                            return [4 /*yield*/, this.account.findOrCreate({
                                                    where: { userId: toUser },
                                                    defaults: { userId: toUser, balance: 0, type: payload.currency, network: payload.network },
                                                    transaction: t
                                                })];
                                        case 2:
                                            account = (_a.sent())[0];
                                            return [4 /*yield*/, this.account.findOne({ where: { userId: fromUser } })];
                                        case 3:
                                            adminAccount = _a.sent();
                                            if (!adminAccount) {
                                                throw '管理员不存在';
                                            }
                                            // await adminAccount.decrement('balance', { by: payload.total, transaction: t })
                                            // await account.increment('balance', { by: payload.total, transaction: t })
                                            //同时创建一笔交易
                                            return [4 /*yield*/, this.tradeService.transferByAccountId(adminAccount.id, { to: account.id, total: payload.total, currency: payload.currency, network: payload.network })];
                                        case 4:
                                            // await adminAccount.decrement('balance', { by: payload.total, transaction: t })
                                            // await account.increment('balance', { by: payload.total, transaction: t })
                                            //同时创建一笔交易
                                            _a.sent();
                                            return [4 /*yield*/, this.accountLog.create({
                                                    userId: toUser,
                                                    type: isCommission ? biz_constant_1.AccountLogTypes.Commission : biz_constant_1.AccountLogTypes.Recharge,
                                                    total: payload.total
                                                }, transactionHost)];
                                        case 5:
                                            log = _a.sent();
                                            return [2 /*return*/, log.id];
                                    }
                                });
                            }); })];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AccountService.prototype.charge = function (userId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (payload.total <= 0) {
                            throw '金额不合法';
                        }
                        return [4 /*yield*/, this.sequelize.transaction(function (t) { return __awaiter(_this, void 0, void 0, function () {
                                var transactionHost, account;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            transactionHost = { transaction: t };
                                            return [4 /*yield*/, this.checkOrderId(payload, t)
                                                // let account = await this.account.findOne({ where: { userId } })
                                                // if (!account) {
                                                //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
                                                // }
                                            ];
                                        case 1:
                                            _a.sent();
                                            return [4 /*yield*/, this.account.findOrCreate({
                                                    where: { userId: userId },
                                                    defaults: { userId: userId, balance: 0 },
                                                    transaction: t
                                                })];
                                        case 2:
                                            account = (_a.sent())[0];
                                            if (account.balance < payload.total) {
                                                throw 'Insufficient balance';
                                            }
                                            return [4 /*yield*/, account.decrement('balance', { by: payload.total, transaction: t })];
                                        case 3:
                                            _a.sent();
                                            return [4 /*yield*/, this.accountLog.create({
                                                    userId: userId,
                                                    type: biz_constant_1.AccountLogTypes.Charge,
                                                    total: -payload.total,
                                                    orderId: payload.orderId
                                                }, transactionHost)];
                                        case 4:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AccountService.prototype.withdraw = function (userId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (payload.total <= 0) {
                            throw '金额不合法';
                        }
                        return [4 /*yield*/, this.sequelize.transaction(function (t) { return __awaiter(_this, void 0, void 0, function () {
                                var transactionHost, account;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            transactionHost = { transaction: t };
                                            return [4 /*yield*/, this.checkOrderId(payload, t)
                                                // let account = await this.account.findOne({ where: { userId } })
                                                // if (!account) {
                                                //   account = await this.account.create({ userId, balance: 0 }, transactionHost)
                                                // }
                                            ];
                                        case 1:
                                            _a.sent();
                                            return [4 /*yield*/, this.account.findOrCreate({
                                                    where: { userId: userId },
                                                    defaults: { userId: userId, balance: 0 },
                                                    transaction: t
                                                })];
                                        case 2:
                                            account = (_a.sent())[0];
                                            if (account.balance < payload.total) {
                                                throw 'Insufficient balance';
                                            }
                                            return [4 /*yield*/, account.decrement('balance', { by: payload.total, transaction: t })];
                                        case 3:
                                            _a.sent();
                                            return [4 /*yield*/, this.accountLog.create({
                                                    userId: userId,
                                                    type: biz_constant_1.AccountLogTypes.Withdraw,
                                                    total: -payload.total,
                                                    orderId: payload.orderId
                                                }, transactionHost)];
                                        case 4:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AccountService.prototype.refund = function (userId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (payload.total <= 0) {
                            throw '金额不合法';
                        }
                        return [4 /*yield*/, this.sequelize.transaction(function (t) { return __awaiter(_this, void 0, void 0, function () {
                                var transactionHost, account;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            transactionHost = { transaction: t };
                                            return [4 /*yield*/, this.account.findOrCreate({
                                                    where: { userId: userId },
                                                    defaults: { userId: userId, balance: 0 },
                                                    transaction: t
                                                })];
                                        case 1:
                                            account = (_a.sent())[0];
                                            if (account.balance < payload.total) {
                                                throw 'Insufficient balance';
                                            }
                                            return [4 /*yield*/, account.decrement('balance', { by: payload.total, transaction: t })];
                                        case 2:
                                            _a.sent();
                                            return [4 /*yield*/, this.accountLog.create({
                                                    userId: userId,
                                                    type: biz_constant_1.AccountLogTypes.Refund,
                                                    total: -payload.total,
                                                    orderId: payload.orderId
                                                }, transactionHost)];
                                        case 3:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AccountService.prototype.payback = function (userId, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (payload.total <= 0) {
                            throw '金额不合法';
                        }
                        if (!payload.orderId) {
                            throw '退款订单号为空';
                        }
                        return [4 /*yield*/, this.sequelize.transaction(function (t) { return __awaiter(_this, void 0, void 0, function () {
                                var transactionHost, log, account;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            transactionHost = { transaction: t };
                                            return [4 /*yield*/, this.accountLog.findOne({
                                                    where: { userId: userId, orderId: payload.orderId, type: biz_constant_1.AccountLogTypes.Charge },
                                                    transaction: t
                                                })];
                                        case 1:
                                            log = _a.sent();
                                            if (!log) {
                                                throw '未查到支付订单';
                                            }
                                            if (log.hasPayback) {
                                                throw '该订单已退款';
                                            }
                                            if (Math.abs(log.total) < payload.total) {
                                                throw '退款金额大于实际支付金额';
                                            }
                                            return [4 /*yield*/, this.account.findOrCreate({
                                                    where: { userId: userId },
                                                    defaults: { userId: userId, balance: 0 },
                                                    transaction: t
                                                })];
                                        case 2:
                                            account = (_a.sent())[0];
                                            if (account.balance < payload.total) {
                                                throw 'Insufficient balance';
                                            }
                                            return [4 /*yield*/, account.increment('balance', { by: payload.total, transaction: t })];
                                        case 3:
                                            _a.sent();
                                            log.hasPayback = true;
                                            return [4 /*yield*/, log.save({ transaction: t })];
                                        case 4:
                                            _a.sent();
                                            return [4 /*yield*/, this.accountLog.create({
                                                    userId: userId,
                                                    type: biz_constant_1.AccountLogTypes.PayBack,
                                                    total: payload.total,
                                                    orderId: payload.orderId
                                                }, transactionHost)];
                                        case 5:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AccountService.prototype.checkOrderId = function (payload, transaction) {
        return __awaiter(this, void 0, void 0, function () {
            var log;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!payload.orderId) {
                            return [2 /*return*/, true];
                        }
                        return [4 /*yield*/, this.accountLog.findOne({ where: { orderId: payload.orderId }, transaction: transaction })];
                    case 1:
                        log = _a.sent();
                        if (log) {
                            throw 'orderId已存在';
                        }
                        return [2 /*return*/, true];
                }
            });
        });
    };
    AccountService.prototype.checkUserWithPassword = function (username, password) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userSevice.checkPasswordByUsername(username, password)];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw '密码错误';
                        }
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AccountService.prototype.checkPaymentByOpenid = function (openid, password) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userSevice.checkPaymentPwdByOpenid(openid, password)];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw '密码错误';
                        }
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AccountService.prototype.checkUser = function (username) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.userSevice.getByUsername(username)];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw 'user Not Found';
                        }
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AccountService.prototype.getUser = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var users;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findAll({ where: { userId: userId } })];
                    case 1:
                        users = _a.sent();
                        if (users.length === 0) {
                            throw 'user Not Found';
                        }
                        return [2 /*return*/, users];
                }
            });
        });
    };
    AccountService.prototype.getUserByType = function (userId, type) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findOne({ where: { userId: userId, type: type } })];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw 'user Not Found';
                        }
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AccountService.prototype.getUserByTypeAndCreate = function (exuser, type, network) {
        return __awaiter(this, void 0, void 0, function () {
            var user, address, pk, web3, account;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findOne({ where: { userId: exuser.id, type: type, network: network } })];
                    case 1:
                        user = _a.sent();
                        if (!!user) return [3 /*break*/, 9];
                        address = void 0;
                        pk = void 0;
                        if (!(network === 'Lightning')) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.lngService.createAddress()];
                    case 2:
                        address = _a.sent();
                        return [3 /*break*/, 5];
                    case 3:
                        web3 = new web3_1["default"]();
                        return [4 /*yield*/, web3.eth.accounts.create()];
                    case 4:
                        account = _a.sent();
                        // 获取生成的私钥
                        pk = account.privateKey;
                        console.log("Generated Private Key: " + pk);
                        // 获取对应的以太坊地址
                        address = account.address;
                        console.log("Generated Ethereum Address: " + address);
                        _a.label = 5;
                    case 5:
                        if (!pk) return [3 /*break*/, 7];
                        return [4 /*yield*/, this.account.create({ accountname: exuser.username + type + '@' + app_config_1.APP.DOMAIN, userId: exuser.id, type: type, network: network, address: address, encrypt: pk })];
                    case 6: return [2 /*return*/, _a.sent()];
                    case 7: return [4 /*yield*/, this.account.create({ accountname: exuser.username + '@' + app_config_1.APP.DOMAIN, userId: exuser.id, type: type, network: network, address: address })];
                    case 8: return [2 /*return*/, _a.sent()];
                    case 9: return [2 /*return*/, user];
                }
            });
        });
    };
    AccountService.prototype.getAccountByAccountName = function (accountname) {
        return __awaiter(this, void 0, void 0, function () {
            var user;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findOne({ where: { accountname: accountname } })];
                    case 1:
                        user = _a.sent();
                        if (!user) {
                            throw 'user Not Found';
                        }
                        return [2 /*return*/, user];
                }
            });
        });
    };
    AccountService.prototype.getAccountByAccountNameOrAddress = function (keywork) {
        return __awaiter(this, void 0, void 0, function () {
            var exaccount;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, this.account.findOne({ where: (_a = {}, _a[sequelize_2.Op.or] = [{ accountname: keywork }, { address: keywork }], _a) })];
                    case 1:
                        exaccount = _b.sent();
                        return [2 /*return*/, exaccount];
                }
            });
        });
    };
    AccountService.prototype.getAccountByAccountNameOrAddressWithNetWorkType = function (keywork, type, network) {
        return __awaiter(this, void 0, void 0, function () {
            var queryConditions, exaccount;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        queryConditions = (_a = {},
                            _a[sequelize_2.Op.and] = [
                                { type: type },
                                { network: network },
                                (_b = {},
                                    _b[sequelize_2.Op.or] = [{ accountname: keywork }, { address: keywork }],
                                    _b)
                            ],
                            _a);
                        return [4 /*yield*/, this.account.findOne({ where: queryConditions })];
                    case 1:
                        exaccount = _c.sent();
                        return [2 /*return*/, exaccount];
                }
            });
        });
    };
    //保证是自己查的
    AccountService.prototype.getAccountByIdAndAuth = function (accountId, userId) {
        return __awaiter(this, void 0, void 0, function () {
            var account;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findOne({
                            where: {
                                id: accountId,
                                userId: userId
                            }
                        })];
                    case 1:
                        account = _a.sent();
                        if (!account) {
                            throw 'account Not Found';
                        }
                        return [2 /*return*/, account];
                }
            });
        });
    };
    //不对外开放
    AccountService.prototype.getAccountById = function (accountId) {
        return __awaiter(this, void 0, void 0, function () {
            var account;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findOne({
                            where: {
                                id: accountId
                            }
                        })];
                    case 1:
                        account = _a.sent();
                        if (!account) {
                            throw 'account Not Found';
                        }
                        return [2 /*return*/, account];
                }
            });
        });
    };
    AccountService.prototype.page = function (payload, publicOnly) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, pageNum, _b, pageSize, sort, query, where, result;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _a = payload.pageNum, pageNum = _a === void 0 ? 1 : _a, _b = payload.pageSize, pageSize = _b === void 0 ? 10 : _b, sort = payload.sort, query = __rest(payload, ["pageNum", "pageSize", "sort"]);
                        where = __assign({}, query);
                        return [4 /*yield*/, this.account.findAndCountAll({
                                where: where,
                                limit: pageSize,
                                offset: (pageNum - 1) * pageSize
                            })];
                    case 1:
                        result = _c.sent();
                        return [2 /*return*/, result];
                }
            });
        });
    };
    AccountService.prototype.all = function (payload, publicOnly) {
        return __awaiter(this, void 0, void 0, function () {
            var where;
            return __generator(this, function (_a) {
                where = __assign({}, payload);
                if (publicOnly) {
                    where.isActive = true;
                }
                return [2 /*return*/, this.account.findAll({ where: where })];
            });
        });
    };
    AccountService.prototype.create = function (payload) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, payload.save()];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, payload.reload()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, payload];
                }
            });
        });
    };
    AccountService.prototype.update = function (id, payload) {
        return __awaiter(this, void 0, void 0, function () {
            var model, Account;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findByPk(id)];
                    case 1:
                        model = _a.sent();
                        if (!model) {
                            throw 'account Not Found';
                        }
                        model.setAttributes(payload.dataValues);
                        return [4 /*yield*/, model.save()];
                    case 2:
                        Account = _a.sent();
                        return [2 /*return*/, Account];
                }
            });
        });
    };
    AccountService.prototype.remove = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var Account;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.account.findByPk(id)];
                    case 1:
                        Account = _a.sent();
                        if (!Account) {
                            throw 'account Not Found';
                        }
                        return [4 /*yield*/, Account.destroy()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, Account];
                }
            });
        });
    };
    AccountService.prototype.batchRemove = function (ids) {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                return [2 /*return*/, this.account.destroy({
                        where: { id: (_a = {}, _a[sequelize_2.Op["in"]] = ids, _a) }
                    })];
            });
        });
    };
    AccountService = __decorate([
        common_1.Injectable(),
        __param(1, sequelize_1.InjectModel(account_model_1.Account)),
        __param(2, sequelize_1.InjectModel(account_log_model_1.AccountLog))
    ], AccountService);
    return AccountService;
}());
exports.AccountService = AccountService;
