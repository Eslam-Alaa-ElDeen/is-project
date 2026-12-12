import mongoose, { HydratedDocument } from "mongoose";
import { SALT } from "../../config/config.service";
import { Hash } from "../../common/security/hash.security";
import { Encrypt } from "../../common/security/encryption.security";
import { Iuser } from "../../common/interface/user.interface.js";

const userSchema = new mongoose.Schema<Iuser>(
    {
        fullName: {
            type: String,
            min: 2,
            max:100,
            trim: true,
            required: true,
        },
        email: {
            type: String,
            unique: true,
            required: true,
        },
        password: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true,
        strict: true,
        strictQuery: true,
    }
);

export const userModel =
    mongoose.models.User || mongoose.model("User", userSchema);
