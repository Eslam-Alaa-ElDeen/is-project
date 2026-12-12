
import {
    Model,
    QueryFilter,
    QueryOptions,
    FlattenMaps,
    UpdateQuery,
} from "mongoose";

import { HydratedDocument } from "mongoose";

export abstract class MainRepo<T> {
    constructor(public readonly model: Model<T>) {}

    findOne = async (
        filter: QueryFilter<T> = {},
        options: QueryOptions<T> = {}
    ):Promise<HydratedDocument<T>|FlattenMaps<T> |undefined|null> => {
        return await this.model.findOne(filter).setOptions(options);
    };

    findOneAndUpdate = async (
        filter: QueryFilter<T> = {},
        data: UpdateQuery<T>,
        options: QueryOptions<T> = {}
    ):Promise<HydratedDocument<T>|null> => {
        return await this.model.findOneAndUpdate(filter, data, { returnDocument: "after", ...options });
    };
}
