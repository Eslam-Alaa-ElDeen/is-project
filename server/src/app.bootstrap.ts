import express, { NextFunction, Request, Response } from 'express'
import { connectionDB } from './DB/connection.db';
import cors from "cors"
import { globalError } from './middleware/error.middleware';
import { authRouter} from './modules/index';
import { AppException } from './common/exception';
import {PORT } from './config/config.service';
import { RedisInstance } from './DB/redis.connection';
const app:express.Application=express()
const port:number=PORT||9000;


export const bootstrap=async()=>{
    app.use(express.json(),cors({origin:"*"}))
    await connectionDB()
    await RedisInstance.connect()

    app.use("/auth",authRouter)

    app.listen(port,()=>{
        console.log("isProject_app is listen on port ",port);
    })

    app.get("/",(req:Request,res:Response,next:NextFunction)=>{
        res.status(200).json({
            message:"welcome to IS server"
        })
    })

    app.use('{/*dumm}',(req:Request,res:Response,next:NextFunction)=>{
        throw new AppException("the url is wrong",404,"not found")
    })
    app.use(globalError)
}