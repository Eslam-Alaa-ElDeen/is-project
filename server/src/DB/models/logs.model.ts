import mongoose from "mongoose";
import { Ilogs, logEnumStatus } from "../../common/interface/logs.interface.js";


const logsSchema = new mongoose.Schema<Ilogs>(
    {
        logDate: Date,
        status: {
            type: String,
            enum:logEnumStatus,
            required: true,
        },
        email: {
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

export const logsModel =
    mongoose.models.Logs || mongoose.model("Logs", logsSchema);
