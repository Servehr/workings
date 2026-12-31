import { Router, Request, Response, NextFunction } from "express";
import User from "@/model/user";
import IToken from "@/interfaceIToken";
import HttpException from "@/exception/http.exception";
import jwt, { VerifyErrors } from "jsonwebtoken";
import { verifyToken } from "@/helper/token";
import mongoose from "mongoose";

async function authenticateMiddleware(    
    req: Request,
    res: Response,
    next: NextFunction
): Promise<Response | void> {

    const bearer = req.headers.authorization;
    if(!bearer || !bearer.startsWith('Bearer '))
    {
        return next(new HttpException(401, 'Unauthorized'))
    }
    try 
    {
        const accessToken = bearer?.split('Bearer ')[1].trim()
        const payload: IToken | VerifyErrors = await verifyToken(accessToken)
        if(payload instanceof jwt.JsonWebTokenError)
        {
            return next(new HttpException(401, 'Unauthorized x'))
        }
        
        const user = await User.findById({ _id: payload.userId })
                    .select('firstname surname passport userType')
                    .exec()            
        if(!user)
        {
           return next(new HttpException(401, 'UnAuthorized +'))
        }
        req.user = { userId: user?._id, firstname: user?.firstname, surname: user?.surname, passport: user?.passport, userType: user?.userType }
        return next()
    } catch (error: any) {
        return next(new HttpException(401, 'Unauthorized #'))
    }

}

export default authenticateMiddleware;