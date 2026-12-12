
import {
    Model,
} from "mongoose";
import { MainRepo } from "./main.repo.js";
import { Iuser } from "../../common/interface/user.interface.js";
import { userModel } from "../models/user.model.js";




export  class UserRepo extends MainRepo<Iuser> {
    constructor(model: Model<Iuser> = userModel as Model<Iuser>) {
        super(model);
    }

    create = async ({ data }: { data: Iuser }) => {
        return await this.model.create(data);
    };
}


