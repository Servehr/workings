import { Router, Request, Response, NextFunction } from "express";
import IController from "@/interfaceIController";
import authenticateMiddleware from "@/middleware/validation/authenticated.middleware";
import ArtisanService from "@/service/management/artisan.service";


class CategoryController implements IController {

    public path = '/'

    public router = Router();
    private artisanService = new ArtisanService();

    constructor()
    {
        this.initializeRoutes()
    }

    private initializeRoutes(): void
    {
        this.router.get(`${this.path}artisans`, authenticateMiddleware, this.categories)
    }
    
    private categories = async(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => 
    {
        // const allUsers = await this.artisanService.categories()
        //return res.sendSuccess(allUsers, ``)
    }

}

export default CategoryController;