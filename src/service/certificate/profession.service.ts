import Profession from "@/model/management/profession";
import { paginate } from "@/utils/pagination";
import { responseFormat } from "@/utils/response-format";


class ProfessionService {

  
    public async Professions(page: number, limit: number): Promise<Error | String | any>
    { 
      return await paginate(Profession, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, '_id name', null)               
    }

    public async create(name: string): Promise<Error | string | any>
    {
      await Profession.create({ name })
      return name
    }

    public async update(profession: string, name: string): Promise<Error | string | any>
    {
      const doesExist = await Profession.findOne({ profession })
      if(!doesExist)
      {
        responseFormat('Result find no match', 400, null)
      }
      const updateProfession = await Profession.findOneAndUpdate({ _id: profession }, { $set: { name: name } }) 
      return updateProfession?.name
    }    

    public async removeProfession(profession: string): Promise<Error | string | any>
    {
      const professionToRemove = await Profession.findOne({ _id: profession })
      if(!professionToRemove)
      {
        responseFormat('Invalid request passed', 400, null)       
      }
      const removedProfession = await Profession.findOneAndUpdate({ _id: profession }, { $set: { deletedAt: Date.now() } })
      return removedProfession?.name + ' deleted'
    }

    public async restoreProfession(profession: string): Promise<Error | string | any>
    {
      const professionToRestore = await Profession.findOne({ _id: profession })
      if( professionToRestore)
      {
        responseFormat('Invalid request passed', 400, null)         
      }
      const restored =  await Profession.findOneAndUpdate({ _id: profession }, { $set: { deletedAt: null } })
      return restored?.name + ' restored'
    }

    public async deleteProfession(profession: string): Promise<Error | string | any>
    {
      const DeleteProfession = await Profession.findOne({ _id: profession })
      if(!DeleteProfession)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      await Profession.findOneAndDelete({ _id: DeleteProfession?._id })
      return DeleteProfession?.name + ' deleted'
    }
    

}

export default ProfessionService;