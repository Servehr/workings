import { Router, Request, Response, NextFunction } from "express"
import IController from "@/interfaceIController"
import ArtisanService from "@/service/management/artisan.service";
import mongoose from "mongoose";
import { errorProps, responseFormat } from "@/utils/response-format";


class ArtisanController implements IController {

    public path = '/artisan';
    public router = Router();
    private artisanService = new ArtisanService();


    constructor()
    {
        this.initializeRoutes()
    }

    private initializeRoutes(): void
    {
        this.router.get(`${this.path}`, this.artisans)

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

    private artisans = async (req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<Response | void> => {
        
        const page = req.query.page
        const limit = req.query.limit
        
        const artisans = await this.artisanService.artisans(Number(page), Number(limit))
        return res.sendSuccess(artisans, `All Artisan`)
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
            const NewlyCreated = await this.artisanService.create(name, description)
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
            const { artisan, name, description } = req?.body
            if(!mongoose.isValidObjectId(artisan)) 
            {    
               responseFormat('Invalid parameter passed Q', 400, null)
            } else {
                await this.artisanService.update(artisan, name.toLowerCase(), description.toLowerCase())
                return res.sendSuccess({}, `Artisan updated`)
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
            const { artisan } = req?.body
            if(!mongoose.isValidObjectId(artisan) || !artisan) 
            { 
                responseFormat('Invalid parameter passed', 400, null)
            } else {
                const deetedAt = await this.artisanService.remove(artisan)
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
            const { artisan } = req?.body
            if(!mongoose.isValidObjectId(artisan) || !artisan) 
            {    
               responseFormat('Invalid parameter passed', 400, null)
               
            } else {
                const deetedAt = await this.artisanService.restore(artisan)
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
            const { artisan } = req?.body
            if(!mongoose.isValidObjectId(artisan) || !artisan) 
            {    
               responseFormat('Invalid parameter passed', 400, null)

            } else {
                const deetedAt = await this.artisanService.delete(artisan)
                return res.sendSuccess({}, `${deetedAt} permanently deleted`)
            }
        } catch (error: any) {
            
             let err = JSON.parse(error.message)
             const { errMsg, code, data } = errorProps(err)
             res.sendError(errMsg, code, data)
        }
    }    


}

export default ArtisanController;