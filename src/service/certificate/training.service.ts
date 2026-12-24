import Training from "@/model/management/training";
import { paginate } from "@/utils/pagination";
import { responseFormat } from "@/utils/response-format";


class TrainingService {

  
    public async trainings(page: number, limit: number): Promise<Error | String | any>
    {       
      const children = {      
        path: 'divisions',
        match: { deletedAt: null },
        select: '_id name description'
      }
      return await paginate(Training, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, '_id name', children)               
    }

    public async create(name: string): Promise<Error | string | any>
    {
      await Training.create({ name })
      return name
    }

    public async update(training: string, name: string): Promise<Error | string | any>
    {
      const doesExist = await Training.findOne({ training })
      if(!doesExist)
      {
        responseFormat('Result find no match', 400, null)
      }
      const updateTraining = await Training.findOneAndUpdate({ _id: training }, { $set: { name: name } }) 
      return updateTraining?.name
    }    

    public async removeTraining(training: string): Promise<Error | string | any>
    {
      const trainginToRemove = await Training.findOne({ _id: training })
      if(!trainginToRemove)
      {
        responseFormat('Invalid request passed', 400, null)       
      }
      const removedTraining = await Training.findOneAndUpdate({ _id: training }, { $set: { deletedAt: Date.now() } })
      return removedTraining?.name + ' deleted'
    }

    public async restoreTraining(training: string): Promise<Error | string | any>
    {
      const trainingToRestore = await Training.findOne({ _id: training })
      if(!trainingToRestore)
      {
        responseFormat('Invalid request passed', 400, null)         
      }
      const restored =  await Training.findOneAndUpdate({ _id: training }, { $set: { deletedAt: null } })
      return restored?.name + ' restored'
    }

    public async deleteTraining(training: string): Promise<Error | string | any>
    {
      const DeleteTraining = await Training.findOne({ _id: training })
      if(!DeleteTraining)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      await Training.findOneAndDelete({ _id: DeleteTraining?._id })
      return DeleteTraining?.name + ' deleted'
    }
    

}

export default TrainingService;