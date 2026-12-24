import Seminar from "@/model/seminar";
import User from "@/model/user";
import { paginate } from "@/utils/pagination";
import { responseFormat } from "@/utils/response-format";
import { uploadImage } from "@/utils/uploadImage";
import { uploadImages } from "@/utils/uploadImages";


class SeminarService {


    public async seminars(page: number, limit: number): Promise<Error | String | any>
    {
       const fields: string = 'title logo location time date host about speakers facebook youtube tiktok instagram twitch x'
       return await paginate(Seminar, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, fields, null)    
    }

    public async create(seminar: any, eventBanner: string, speakers: { speaker: string }[]): Promise<Error | string | any>
    {
      const user = await User.findOne({ _id: 'user' })
      let banner: string = ''
      let eventSpeakers: { image: string, folder: string }[] = []
      let theSpeakers: string[] = []

      speakers?.map((spk: { speaker: string }) => 
      {
        eventSpeakers.push({ image: spk.speaker, folder: 'speaker' })
      })
      
      await uploadImage(eventBanner, 'events')
      .then((response) => {
         eventBanner = response.secure_url
      })

      await uploadImage(eventBanner, 'events')
      .then((response) => {
         banner = response.secure_url
      })

      await uploadImages(eventSpeakers)
      .then((response) =>
      {
         const secureUrls: any = response.map(res => res.secure_url)
         theSpeakers.push(secureUrls)
      })

      for (let index = 0; index < speakers.length; index++) 
      {
         speakers[index].speaker = theSpeakers[index]         
      }

      seminar.user = ''
      seminar.banner = banner
      seminar.speakers = speakers
      return await Seminar.create({ seminar })
    }

    public async update(seminar: string, event: any): Promise<Error | string | any>
    {
      const seminarToUpdate = await Seminar.findOne({ _id: seminar })
      if(!seminarToUpdate)
      {
        responseFormat('Invalid request passed', 400, null)         
      }
      await Seminar.updateOne({ _id: seminar }, { $set: 
                                                         { 
                                                            title: event.title, logo: event.logo, banner: event.banner, location: event.location, time: event.time, date: event.date, host: event.host, about: event.about, 
                                                            facebook: event.facebook, youtube: event.youtube, tiktok: event.tiktok, instagram: event.instagram, twitch: event.twitch, x: event.x
                                                         } 
                                                }
                                             ) 
      return 'Event Updated'
    } 

    public async changeBanner(event: string, banner: string)
    {
      let eventBanner: string = ''
      await uploadImage(banner, 'events')
      .then((response) => {
         eventBanner = response.secure_url
      })
      await Seminar.findOneAndUpdate({ _id: event }, { $set: { banner: eventBanner } })
      const eventName = await Seminar.findById({ _id: event })
      return eventName.title
    }

    public async updateSpeaker(event: string, speaker: string, title: string, name: string, url: string, hierarchy: number)
    {
      const newData = { title: title, name: name, url: url, hierarchy: hierarchy, status: true }
      const semnar = await Seminar.findOne({ _id: event })
      if(!semnar)
      {
         responseFormat('Invalid request passed', 400, null)         
      }       
      let speakerPosition: number = -1
      const hasSpeakerAtAll = await Seminar.findOne({ _id: event })  
      const theSpeakers = hasSpeakerAtAll.speakers
      if(theSpeakers?.length > 0)
      {
        for (let index = 0; index < theSpeakers.length; index++) 
        {
          if(theSpeakers[index]._id === speaker)
          {
            speakerPosition = index
          }
        }
        
        const toUpdate = `speakers.${speakerPosition}`
        await Seminar.findOneAndUpdate({ _id: event }, { $set: { [toUpdate]: newData } } )

      } else {
         await Seminar.findOneAndUpdate({ _id: event }, { $push: { speakers: newData } } )
      }
    }

    public async removeSpeaker(event: string, speaker: string)
    {
      const semnar = await Seminar.findOne({ _id: event })
      if(!semnar)
      {
        responseFormat('Invalid request passed', 400, null)         
      } 
      let speakerPosition: number = -1
      const hasSpeakerAtAll = await Seminar.findOne({ _id: event })  
      const theSpeakers = hasSpeakerAtAll.speakers
      let currentSpeaker = { title: String, name: String, url: String, hierarchy: String, status: Boolean }   
      if(theSpeakers?.length > 0)
      {
        for (let index = 0; index < theSpeakers.length; index++) 
        {
          if(theSpeakers[index]._id === speaker)
          {
            speakerPosition = index
            currentSpeaker = theSpeakers[index]
          }
        }
        const newData = { title: currentSpeaker.title, name: currentSpeaker.name, url: currentSpeaker.url, hierarchy: currentSpeaker.hierarchy, status: false }
        const toUpdate = `speakers.${speakerPosition}`
        await Seminar.findOneAndUpdate({ _id: event }, { $set: { [toUpdate]: newData } } )

      } else {
         responseFormat('Invalid request passed', 400, null) 
      }    
    }

    public async restoreSpeaker(event: string, speaker: string)
    {
      const semnar = await Seminar.findOne({ _id: event })
      if(!semnar)
      {
        responseFormat('Invalid request passed', 400, null)         
      } 
      let speakerPosition: number = -1
      const hasSpeakerAtAll = await Seminar.findOne({ _id: event })  
      const theSpeakers = hasSpeakerAtAll.speakers
      let currentSpeaker = { title: String, name: String, url: String, hierarchy: String, status: Boolean }   
      if(theSpeakers?.length > 0)
      {
        for (let index = 0; index < theSpeakers.length; index++) 
        {
          if(theSpeakers[index]._id === speaker)
          {
            speakerPosition = index
            currentSpeaker = theSpeakers[index]
          }
        }
        const newData = { title: currentSpeaker.title, name: currentSpeaker.name, url: currentSpeaker.url, hierarchy: currentSpeaker.hierarchy, status: true }
        const toUpdate = `speakers.${speakerPosition}`
        await Seminar.findOneAndUpdate({ _id: event }, { $set: { [toUpdate]: newData } } )

      } else {
         responseFormat('Invalid request passed', 400, null) 
      }    
    }

    public async deleteSpeaker(event: string, speaker: string)
    {
      const semnar = await Seminar.findOne({ _id: event })
      if(!semnar)
      {
        responseFormat('Invalid request passed', 400, null)         
      } 
      
      const hasSpeakerAtAll = await Seminar.findOne({ _id: event })  
      const theSpeakers = hasSpeakerAtAll.speakers 
      if(theSpeakers?.length > 0)
      {
        for (let index = 0; index < theSpeakers.length; index++) 
        {
          if(theSpeakers[index]._id === speaker)
          {
            theSpeakers.highlights[index].splice(index, 1)
          }
        }
      } else {
         responseFormat('Invalid request passed', 400, null) 
      }    
    }

    public async restoreEventSeminar(event: string)
    {
      const eventToRestore = await Seminar.findOne({ _id: event })
      if(!eventToRestore)
      {
         responseFormat('Invalid request passed', 400, null)         
      }
      await Seminar.findOneAndUpdate({ _id: event }, { $set: { deletedAt: null } })
      return eventToRestore?.name + ' restored'      
    }

    public async deleteEventSeminar(event: string)
    {
      const foreverDeleteEvent = await Seminar.findOne({ _id: event })
      if(!foreverDeleteEvent)
      {
        responseFormat('Invalid request passed', 400, null)         
      }
      await Seminar.findOneAndDelete({ _id: foreverDeleteEvent?._id })
      return foreverDeleteEvent?.name + ' deleted'
    } 
    

}

export default SeminarService;