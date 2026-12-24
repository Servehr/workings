import { Router, Request, Response, NextFunction } from "express"
import IController from "@/interfaceIController"
import UserTypeService from "@/service/management/user-type.service";
import mongoose from "mongoose";
import { errorProps, responseFormat } from "@/utils/response-format";


class UserTypeController implements IController {

    public path = '/user-type';
    public router = Router();
    private userTypeService = new UserTypeService();


    constructor()
    {
        this.initializeRoutes()
    }

    private initializeRoutes(): void
    {
        this.router.get(`${this.path}`, this.userTypes)

        this.router.post(`${this.path}/create`,
            // validateMiddleware(validate.register),
            this.create
        )
        this.router.put(`${this.path}/update`,
            // validateMiddleware(validate.register),
            this.update
        )
        this.router.put(`${this.path}/remove`,
            // validateMiddleware(validate.register),
            this.remove
        )
        this.router.put(`${this.path}/restore`,
            // validateMiddleware(validate.register),
            this.restore
        )
        this.router.put(`${this.path}/delete`,
            // validateMiddleware(validate.register),
            this.delete
        )
    }

    private userTypes = async (req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<Response | void> => {
        
        const page = req.query.page
        const limit = req.query.limit
        
        const allTypeOfUsers = await this.userTypeService.userTypes(Number(page), Number(limit))
        return res.sendSuccess(allTypeOfUsers, `All type of user`)
    }

    private create = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        try 
        {
            const { name, description } = req?.body
            if(!name && !description)
            {    
               responseFormat('Attempt to all field', 400, null)
            }
            const NewlyCreated = await this.userTypeService.create(name, description)
            return res.sendSuccess({}, `${NewlyCreated} created`)
            
        } catch (error: any) {
            
             let err = JSON.parse(error.message)
             const { errMsg, code, data } = errorProps(err)
             res.sendError(errMsg, code, data)
        }
    }

    private update = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        try 
        {
            const { type, name, description } = req?.body
            if(!mongoose.isValidObjectId(type)) 
            {    
               responseFormat('Invalid parameter passed', 400, null)
            } else {
                await this.userTypeService.update(type, name.toLowerCase(), description.toLowerCase())
                return res.sendSuccess({}, `User-Type updated`)
            }
        } catch (error: any) {
            
             let err = JSON.parse(error.message)
             const { errMsg, code, data } = errorProps(err)
             res.sendError(errMsg, code, data)
        }
    }

    private remove = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        try 
        {
            const { userType } = req?.body
            console.log(userType)
            if(!mongoose.isValidObjectId(userType) || !userType) 
            { 
                responseFormat('Invalid parameter passed', 400, null)
            } else {
                const deetedAt = await this.userTypeService.remove(userType)
                return res.sendSuccess({}, `${deetedAt} deleted`)
            }
        } catch (error: any) {
            
             let err = JSON.parse(error.message)
             const { errMsg, code, data } = errorProps(err)
             res.sendError(errMsg, code, data)
        }
    }

    private restore = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        try 
        {
            const { userType } = req?.body
            if(!mongoose.isValidObjectId(userType) || !userType) 
            {    
               responseFormat('Invalid parameter passed', 400, null)
               
            } else {
                const deetedAt = await this.userTypeService.restore(userType)
                return res.sendSuccess({}, `${deetedAt} restored`)
            }
        } catch (error: any) {
            
             let err = JSON.parse(error.message)
             const { errMsg, code, data } = errorProps(err)
             res.sendError(errMsg, code, data)
        }
    }

    private delete = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        try 
        {
            const { userType } = req?.body
            if(!mongoose.isValidObjectId(userType) || !userType) 
            {    
               responseFormat('Invalid parameter passed', 400, null)

            } else {
                const deetedAt = await this.userTypeService.delete(userType)
                return res.sendSuccess({}, `${deetedAt} permanently deleted`)
            }
        } catch (error: any) {
            
             let err = JSON.parse(error.message)
             const { errMsg, code, data } = errorProps(err)
             res.sendError(errMsg, code, data)
        }
    }    


}

export default UserTypeController;