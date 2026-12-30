"use strict";
// import mongoose from "mongoose"
// require("dotenv").config();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// const dbUrl:string = process.env.DB_URL || '';
// const connectDB =async () => {
//     try {
//         await mongoose.connect(dbUrl).then((data:any)=>{
//         console.log(`database is connected with ${data.connection.host}`)
//         })
//     } catch (error:any)
//      {
//         console.log(error.message)
//         setTimeout(connectDB, 5000)
//     }
// }
// export default connectDB;
const mongoose_1 = __importDefault(require("mongoose"));
require("dotenv").config();
const dbUrl = process.env.DB_URL || "";
const connectDB = () => __awaiter(void 0, void 0, void 0, function* () {
    if (!dbUrl) {
        throw new Error("DB_URL is missing from environment variables");
    }
    yield mongoose_1.default.connect(dbUrl);
    console.log(`Database connected successfully: ${mongoose_1.default.connection.host}`);
});
exports.default = connectDB;
