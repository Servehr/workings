import { random } from "@/helper/random";
import Offer from "@/model/offer";
import User from "@/model/user";
import OfferRequest from "@/model/offer-request"
import { paginate } from "@/utils/pagination";
import { responseFormat } from "@/utils/response-format";



class OfferService {

    public async offers(page: number, limit: number): Promise<Error | String | any>
    {
      const fields: string = 'amount information'
      const children = 
      {    
         match: { deletedAt: null },
         populate: [
           { path: 'user', select: '_id firstname surname phone email profilePicture' },
           { path: 'request', select: '_id askingPrice status comment', populate: { path: 'user', select: '_id firstname surname phone email profilePicture' } },
           { path: 'rating', select: '-_id type score' },
           { path: 'report', select: '-_id type' },
         ]
      }
      return await paginate(Offer, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, fields, children)    
    }

    public async userOffer(page: number, limit: number): Promise<Error | String | any>
    {       
      const user: string = ''

      const rexource = await Offer.find({ _id: user }, '_id amount information')
          .populate(
            [
              { path: 'user', select: '_id firstname surname phone email profilePicture' },
              { path: 'request', select: '_id askingPrice status comment', populate: { path: 'user', select: '_id firstname surname phone email profilePicture' } },
              { path: 'rating', select: '-_id type score' },
              { path: 'report', select: '-_id type' },
            ]   
      ).lean()
      return rexource  
    }

    public async create(offer: any): Promise<Error | string | any>
    {
      const user = await User.findOne({ _id: offer?.user })
      if(!user)
      {
        responseFormat('Invalid request passed', 400, null)       
      }

      await Offer.create(offer)
      let message: string = `${user?.firstname} ${user?.surname} posted a job`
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

    public async authorizeOffer(offer: string)
    {
      const doesOfferExist =  await Offer.findById({ _id: offer })
      if(!doesOfferExist)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      await Offer.findOneAndUpdate({ _id: offer }, { $set: { approval: true }} )
      
      // get users longitude and latitude
      // const offerLocation = [doesOfferExist?.longitude, doesOfferExist?.latidude]

      // using another method which is geocode
      const userInLocation = await User.find({ country: doesOfferExist?.country, state: doesOfferExist?.state, location: doesOfferExist?.location },  '-_id location' ).lean()
      
      // notify user through email and sms
      
      return
    }
       

}

export default OfferService;