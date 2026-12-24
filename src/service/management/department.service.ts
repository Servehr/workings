
import Department from "@/model/department";
import Role from "@/model/management/role";
import Privilege from "@/model/privilege";
import { paginate } from "@/utils/pagination";
import { responseFormat } from "@/utils/response-format";




class DepartmentService {

    
    public async departments(page: number, limit: number): Promise<Error | String | any>
    {
      // const children = {      
      //    path: 'divisions',
      //    match: { deletedAt: null },
      //    select: '_id name description'
      // }
      return await paginate(Department, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, '_id name description', null)    
    }

    public async departmntsAndRoles(): Promise<Error | string | any>
    {
       const dept = await Department.find().select('_id name')
       const role = await Role.find().select('_id name')
       return { dept, role }
    }

    public async create(name: string, description: string): Promise<Error | string | any>
    {
       await Department.create({ name, description })
       return name
    }


    public async update(department: string, name: string, description: string): Promise<Error | string | any>
    {
        const departmentToUpdate = await Department.findOne({ _id: department })
        if(!departmentToUpdate)
        {
          responseFormat('Invalid request passed', 400, null)        
        }
        await Department.updateOne({ _id: department }, { $set: { name: name, description: description } }) 
        return departmentToUpdate?.name
    }


    public async remove(department: string): Promise<Error | string | any>
    {
        const RemoveDepartment = await Department.findOne({ _id: department })
        if(!RemoveDepartment)
        {
          responseFormat('Invalid request passed', 400, null)
        }
        await Department.updateOne({ _id: department }, { $set: { deletedAt: new Date() } })
        return RemoveDepartment?.name
    }


    public async restore(department: string): Promise<Error | string | any>
    {
        const RestoreDepartment = await Department.findOne({ _id: department })
        if(!RestoreDepartment)
        {
          responseFormat('Invalid request passed', 400, null)
        }
        await Department.updateOne({ _id: department }, { $set: { deletedAt: null } })
        return RestoreDepartment?.name
    }


    public async delete(department: string): Promise<Error | string | any>
    {
        const DeleteDepartment = await Department.findOne({ _id: department })
        if(!DeleteDepartment)
        {
          responseFormat('Invalid request passed', 400, null)
        }
        await Department.deleteOne({ _id: department })
        return DeleteDepartment?.name
    }

    public async roles(department: string)
    {
       const dept = await Department.findById(department)
       if(!dept)
       {
          responseFormat('Invalid request passed', 400, null)
       }
       const checkAssignment = await Privilege.findOne({ department: department })
       if(!checkAssignment)
       {
          responseFormat('Role already assigned department', 400, null)
       }
       const posts = await Privilege.find({ department: department }, { '_id': 0, 'department': 0, 'createdAt': 0, 'updatedAt': 0, '__v': 0 })
                           .populate([ {  path: 'role',  match: { isDeleted: null }, select: '_id, name' }])
       return posts


    }    
    

}

export default DepartmentService;