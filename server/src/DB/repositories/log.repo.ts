
import {
    Model,
} from "mongoose";
import { MainRepo } from "./main.repo.js";
import { logsModel } from "../models/logs.model.js";
import { Ilogs } from "../../common/interface/logs.interface.js";


export  class LogRepo extends MainRepo<Ilogs> {
    constructor(model: Model<Ilogs> = logsModel as Model<Ilogs>) {
        super(model);
    }

    create = async ({ data }: { data: Ilogs }) => {
        return await this.model.create(data);
    };
}


