import UserType from "@/model/user-type.model";
import { paginate } from "@/utils/pagination";
import { responseFormat } from "@/utils/response-format";


class UserTypeService {

  
    public async userTypes(page: number, limit: number): Promise<Error | String | any>
    {
       return await paginate(UserType, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, '_id name description', null)    
    }

    public async create(name: string, description: string): Promise<Error | string | any>
    {
      await UserType.create({ name, description })
      return ''
    }

    public async update(userTypeId: string, name: string, description: string): Promise<Error | string | any>
    {
       const userTypeToUpdate = await UserType.findOne({ _id: userTypeId })
       if(!userTypeToUpdate)
       {
         responseFormat('Invalid request passed', 400, null)           
       }
       await UserType.updateOne({ _id: userTypeId }, { $set: { name: name, description: description } }) 
       return userTypeToUpdate?.name
    }

    public async remove(userTypeId: string): Promise<Error | string | any>
    {
       const RemoveUserType = await UserType.findOne({ _id: userTypeId })
       if(!RemoveUserType)
       {
         responseFormat('Invalid request passed', 400, null)
       }
       await UserType.updateOne({ _id: userTypeId }, { $set: { deletedAt: new Date() } })
       return RemoveUserType?.name
    }


    public async restore(userTypeId: string): Promise<Error | string | any>
    {
        const restoreUserType = await UserType.findOne({ _id: userTypeId })
        if(!restoreUserType)
        {
          responseFormat('Invalid request passed', 400, null)
        }
        await UserType.updateOne({ _id: userTypeId }, { $set: { deletedAt: null } })
        return restoreUserType?.name
    }


    public async delete(userTypeId: string): Promise<Error | string | any>
    {
      const deleteUserType = await UserType.findOne({ _id: userTypeId })
      if(!deleteUserType)
      {
         responseFormat('Invalid request passed', 400, null)
      }
      await UserType.deleteOne({ _id: userTypeId })
      return deleteUserType?.name
    }        

}

export default UserTypeService


