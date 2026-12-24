import Artisan from "@/model/management/artisan";
import { paginate } from "@/utils/pagination";
import { responseFormat } from "@/utils/response-format";




class ArtisanService {

    
    public async artisans(page: number, limit: number): Promise<Error | String | any>
    {
      // return await Artisan.find(
      //     {  
      //       $or: [
      //         { "newField": true },
      //         { "newField": { "$exists": false } }
      //       ], 
      //       deletedAt: null   
      //     },
      //     { name: 1, description: 1 }
      //  ).populate({
      //       path: 'divisions',
      //       match: { deletedAt: null },
      //       select: '_id name description'
      //  })
      
      const children = {      
         path: 'divisions',
         match: { deletedAt: null },
         select: '_id name description'
      }
      return await paginate(Artisan, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, '_id name description', children)    
    }


    public async create(name: string, description: string): Promise<Error | string | any>
    {
      await Artisan.create({ name, description })
      return name
    }


    public async update(artisan: string, name: string, description: string): Promise<Error | string | any>
    {
       const artisanToUpdate = await Artisan.findOne({ _id: artisan })
       if(!artisanToUpdate)
       {
          responseFormat('Invalid request passed', 400, null)       
       }
       await Artisan.updateOne({ _id: artisan }, { $set: { name: name, description: description } }) 
       return artisanToUpdate?.name
    }


    public async remove(artisan: string): Promise<Error | string | any>
    {
       const RemoveArtisan = await Artisan.findOne({ _id: artisan })
       if(!RemoveArtisan)
       {
          responseFormat('Invalid request passed', 400, null)
       }
       await Artisan.updateOne({ _id: artisan }, { $set: { deletedAt: new Date() } })
       return RemoveArtisan?.name
    }


    public async restore(artisan: string): Promise<Error | string | any>
    {
        const RestoreArtisan = await Artisan.findOne({ _id: artisan })
        if(!RestoreArtisan)
        {
          responseFormat('Invalid request passed', 400, null)
        }
        await Artisan.updateOne({ _id: artisan }, { $set: { deletedAt: null } })
        return RestoreArtisan?.name
    }


    public async delete(artisan: string): Promise<Error | string | any>
    {
        const DeleteArtisan = await Artisan.findOne({ _id: artisan })
        if(!DeleteArtisan)
        {
          responseFormat('Invalid request passed', 400, null)
        }
        await Artisan.deleteOne({ _id: artisan })
        return DeleteArtisan?.name
    }    
    

}

export default ArtisanService;