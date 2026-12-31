import { random } from "@/helper/random";
import Offer from "@/model/offer";
import User from "@/model/user";
import OfferRequest from "@/model/offer-request"
import { paginate } from "@/utils/pagenation";
import { responseFormat } from "@/utils/response-format";



class OfferService {

    public async offers(page: number, limit: number): Promise<Error | String | any>
    {
      const fields: string = 'title amount information tag status approval paymentStatus request'
      const children = 
      {    
         populate: [
           { path: 'user', select: '_id firstname surname phone email passport' },
           { path: 'divisions', select: '-_id name' },
           { path: 'request', select: '_id askingPrice status comment', populate: { path: 'user', select: '_id firstname surname phone email passport' } },
           { path: 'rating', select: '-_id type score' },
           { path: 'report', select: '-_id type' },
         ]
      }
      return await paginate<any>(Offer, { deletedAt: null }, children);  
      // return await paginate(Offer, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, fields, children)   
    }

    public async reviewOffer(offer: string): Promise<Error | String | any>
    {
      const fields: string = 'title amount information request tag floor noOfWorkers status approval country state location paymentStatus expiresAt address'
      
       return await Offer.find({ _id: offer }, fields)
          .populate([
              { path: 'user', select: '_id firstname surname phone email passport' },
              { path: 'divisions', select: '-_id name' },
              { path: 'request', select: '_id askingPrice status comment', populate: { path: 'user', select: '_id firstname surname phone email passport' } },
              { path: 'rating', select: '-_id type score' },
              { path: 'report', select: '-_id type' },
            ]).lean() 
    }

    public async userOffer(page: number, limit: number): Promise<Error | String | any>
    {       
      const user: string = ''

      const rexource = await Offer.find({ _id: user }, '_id amount information')
          .populate(
            [
              { path: 'user', select: '_id firstname surname phone email passport' },
              { path: 'request', select: '_id askingPrice status comment', populate: { path: 'user', select: '_id firstname surname phone email passport' } },
              { path: 'rating', select: '-_id type score' },
              { path: 'report', select: '-_id type' },
            ]   
      ).lean()
      return rexource  
    }

    public async create(offer: any): Promise<Error | string | any>
    {
      const currentUser = "6b2506b7a97f244ae626716d"
      const employer = await User.findOne({ _id: currentUser })
      Object.assign(offer.offer, { user: currentUser })
      Object.assign(offer.offer, { tag: 'OFR-'+random.character(6)+random.character(5)+random.character(6) })
      // console.log(offer.offer.divisions)
      await Offer.create(offer.offer)
      let message: string = `${employer?.firstname} ${employer?.surname} posted a job`
      return message
    }

    public async cancelOffer(offer: string): Promise<Error | string | any>
    {
      const offerToCancel = await Offer.findOne({ _id: offer })
      if(!offerToCancel)
      {
        responseFormat('Invalid request passed', 400, null)        
      }
      await Offer.updateOne({ _id: offer }, { $set: { status: 'cancelled' } })
      const cancelledOffer = await User.findOne({ _id: offerToCancel?.user })
      return `${cancelledOffer?.firstname} ${cancelledOffer?.surname} canceled offer with Tag ID ${offerToCancel?.tag}`      
    }    

    public async applyForWork(user: string, offer: string, askingPrice: string, comment: string): Promise<Error | string | any>
    {
      const doesOfferExist =  await Offer.findById({ _id: offer })
      if(!doesOfferExist)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      await OfferRequest.create({ offer, user, askingPrice, comment })
      return
    }

    public async rateOffer(offer: string, score: string)
    {
      const doesOfferExist =  await Offer.findById({ _id: offer })
      if(!doesOfferExist)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      const user: string = ''
      const newData = { user, score }
      await Offer.findOneAndUpdate({ _id: offer }, { $push: { rating: newData } } )
      return
    }

    public async reportOffer(offer: string, type: string, comment: string)
    {
      const doesOfferExist =  await Offer.findById({ _id: offer })
      if(!doesOfferExist)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      const user: string = ''
      const newData = { offer, type, comment }
      await Offer.findOneAndUpdate({ _id: offer }, { $push: { rating: newData } } )
      return
    }

    public async authorizeOffer(offer: string, status: string)
    {
      const doesOfferExist =  await Offer.findById({ _id: offer })
      if(!doesOfferExist)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      await Offer.findOneAndUpdate({ _id: offer }, { $set: { approval: status }} )
      
      // get users longitude and latitude
      // const offerLocation = [doesOfferExist?.longitude, doesOfferExist?.latidude]

      // using another method which is geocode
      const userInLocation = await User.find({ country: doesOfferExist?.country, state: doesOfferExist?.state, location: doesOfferExist?.location },  '-_id location' ).lean()
      
      // notify user through email and sms
      
      return
    }

    public async engagement(offer: string): Promise<Error | string | any>
    {
      
    }

    public async engagementDetail(offer: string): Promise<Error | string | any>
    {
      
    }
       

}

export default OfferService;