import { Router, Request, Response, NextFunction } from "express"
import IController from "@/interfaceIController"
import OfferService from "@/service/offer.service";
import mongoose from "mongoose";
import { errorProps, responseFormat } from "@/utils/response-format";
import authenticateMiddleware from "@/middleware/validation/authenticated.middleware";


class OfferController implements IController {

    public path = '/offer';
    public router = Router();
    private offerService = new OfferService();


    constructor()
    {
       this.initializeRoutes()
    }

    private initializeRoutes(): void
    {
        // this.router.get(`${this.path}`, (req: Request, res: Response, next: NextFunction) =>  authenticateMiddleware(req, res, next), this.offers)

        this.router.get(`${this.path}`, this.offers)

        this.router.get(`${this.path}/new`, this.userOffer)

        this.router.post(`${this.path}/new`,
            // validateMiddleware(validate.register),
            this.create
        )

        this.router.get(`${this.path}/detail/:offer`,
            // validateMiddleware(validate.register),
            this.offerDetail
        )

        this.router.put(`${this.path}/authorize`,
            // validateMiddleware(validate.register),
            this.authorize
        )

        this.router.put(`${this.path}/cancel`,
            // validateMiddleware(validate.register),
            this.cancelOffer
        )

        this.router.get(`${this.path}/engagement/:offer`, this.engagement)

        this.router.get(`${this.path}/engagement-detail/:offer`, this.engagementDetail)
    }
    

    private offers = async (req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<Response | void> => {
        
        const page = req.query.page ?? 1
        const limit = req.query.limit ?? 20

        const offers = await this.offerService.offers(Number(page), Number(limit));
        return res.sendSuccess(offers, `All offers`)
    }

    private offerDetail = async (req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<Response | void> => {
        
        const offer = req.params.offer

        const offerDetail = await this.offerService.reviewOffer(offer);
        return res.sendSuccess(offerDetail, `Offer Detail`)
    }

    private userOffer = async (req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<Response | void> => {
        
        const page = req.query.page
        const limit = req.query.limit

        const userOffers = await this.offerService.userOffer(Number(page), Number(limit));
        return res.sendSuccess(userOffers, `All offers`)
    }  

    private create = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        
        const { offer } = req?.body;
        const NewlyCreated = await this.offerService.create(offer)
        return res.sendSuccess({}, `${NewlyCreated}`)
    }  

    private cancelOffer = async (req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<Response | void> => {

        const { offer, status } = req.body
        const cancelJobOffer = await this.offerService.cancelOffer(offer);
        return res.sendSuccess({}, cancelJobOffer)
    }

    private applyForWrk = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        
        const { user, offer, askingPrice, comment } = req?.body;
        await this.offerService.applyForWork(user, offer, askingPrice, comment)
        return res.sendSuccess({}, `Offer Submitted`)        
    }

    private offerRating = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        
        const { offer, score } = req?.body;
        await this.offerService.rateOffer(offer, score)
        return res.sendSuccess({}, `Rating Done`)        
    }

    private offerReport = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        
        const { offer, type, comment } = req?.body;
        await this.offerService.reportOffer(offer, type, comment)
        return res.sendSuccess({}, `Report Done`)        
    }

    private authorize = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        
        const { offer, status } = req?.body;
        await this.offerService.authorizeOffer(offer, status)
        return res.sendSuccess({}, `Offer approved and notification sent to artisans around`)        
    }

    private engagement = async (req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<Response | void> => {
        
        const offer = req.query.offer as string

        const engagement = await this.offerService.engagement(offer);
        return res.sendSuccess(engagement, `All Engagement`)
    }

    private engagementDetail = async (req: Request,
        res: Response,
        next: NextFunction
    ) : Promise<Response | void> => {
        
        const offer = req.query.offer as string

        const engagementDetail = await this.offerService.engagementDetail(offer);
        return res.sendSuccess(engagementDetail, `Detail of engaged offer`)
    }

}

export default OfferController;