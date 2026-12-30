
import Department from "@/model/department";
import User from "@/model/user";
import Role from "@/model/management/role"
import UserType from "@/model/user-type.model"
import Newsletter from "@/model/newsletter";
import { paginate } from "@/utils/pagination";
import fastForm from "@/model/management/fast-response"
import { responseFormat } from "@/utils/response-format";




class UserService {

    
    public async users(): Promise<Error | String | any>
    {
       return await User.find(
          { deletedAt: null },
          { firstname: 1, surname: 1, phone: 1, email: 1, status: 1, profilePicture: 1, role: 1, skills: 1, country: 1, state: 1, lga: 1, company: 1,  }
       ) 

      //  return await User.find(
      //     {  
      //       $or: [
      //         { "newField": true },
      //         { "newField": { "$exists": false } }
      //       ], 
      //       deletedAt: null   
      //     },
      //     { name: 1, description: 1 }
      //  ) 
    }


    public async create(user: any): Promise<Error | string | any>
    {
      await User.create({ user })
      const fullname: string = `${user?.firstname} - ${user?.lastname}`
      return fullname
    }


    public async update(user: any): Promise<Error | string | any>
    {
       const UserToUpdate = await User.findOne({ _id: user?.user })
       if(!UserToUpdate)
       {
          responseFormat('Invalid request passed', 400, null)       
        }
        await User.updateOne({ _id: user?.user }, { $set: { firstname: user.firstname, lastname: user?.lastname } })
        const fullname: string = `${user?.firstname} - ${user?.lastname}` 
        return fullname
    }


    public async remove(user: string): Promise<Error | string | any>
    {
       const RemoveUser = await User.findOne({ _id: user })
       if(!RemoveUser)
       {
          responseFormat('Invalid request passed', 400, null)
       }
       await User.updateOne({ _id: user }, { $set: { deletedAt: new Date() } })
       const fullname: string = `${RemoveUser?.firstname} - ${RemoveUser?.surname}` 
       return fullname
    }


    public async restore(user: string): Promise<Error | string | any>
    {
      const RestoreUser = await User.findOne({ _id: user })
      if(!RestoreUser)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      await User.updateOne({ _id: user }, { $set: { deletedAt: null } })
      const fullname: string = `${RestoreUser?.firstname} - ${RestoreUser?.surname}` 
      return fullname
    }


    public async delete(user: string): Promise<Error | string | any>
    {
      const DeleteUser = await User.findOne({ _id: user })
      if(!DeleteUser)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      await User.deleteOne({ _id: user })
      const fullname: string = `${DeleteUser?.firstname} - ${DeleteUser?.surname}` 
      return fullname
    }

    public async authorize(user: string, department: string, role: string)
    {
      const DoesUserExist = await User.findOne({ _id: user })
      if(!DoesUserExist)
      {
        responseFormat('Invalid user parameter passed', 400, null)
      } 
       
      const DoesDepartmentExist = await Department.findOne({ _id: department })
      if(!DoesDepartmentExist)
      {
        responseFormat('Invalid department parameter passed', 400, null)
      } 
       
      const DoesRoleExist = await Department.findOne({ _id: role })
      if(!DoesRoleExist)
      {
        responseFormat('Invalid role parameter passed', 400, null)
      } 

      let UserRole =  DoesUserExist?.role

      let message: string = ''
      if(UserRole)
      {
        await User.findByIdAndUpdate(user, 
          { $pull: { role: role } }, 
          { new: true }
        )
        message = `${DoesUserExist?.firstname} ${DoesUserExist?.surname} assigned from ${DoesRoleExist?.name}`
      } else {
        await User.findByIdAndUpdate(user, 
          { $push: { role: role } }, 
          { new: true }
        )
        message = `${DoesUserExist?.firstname} ${DoesUserExist?.surname} withdrawn from ${DoesRoleExist?.name}`
      } 
      return message      
    }    


    public async userLists(userType: string)
    {
       const DoesUserTypeExist = await UserType.findOne({ _id: userType })
       if(!DoesUserTypeExist)
       {
         responseFormat('Invalid user parameter passed', 400, null)
       } 

       return await User.find(
         {  
           $or: [
             { "newField": true },
             { "newField": { "$exists": false } }
           ], 
           deletedAt: null   
         },
         { firstname: 1, surname: 1, phone: 1, email: 1, profilePicture: 1, department: 1, role: 1 }
       ).populate({
           path: 'department',
           match: { deletedAt: null },
           select: '_id name description'
       })      
    }

    public async profile(user: string): Promise<any>
    {
       const DoesUserExist = await User.findOne({ _id: user })
       if(!DoesUserExist)
       {
         responseFormat('Invalid user parameter passed', 400, null)
       } 
      if(!DoesUserExist)
      {
         return []
      }
      return await User.find({ _id: user }).select('-_id firstname surname phone email userType')
    }

    public async searchUser(keyword: string)
    {
       const users = await User.find(
        {
          $or: [
            { firstname: { $regex: keyword, $options: 'i' } },
            { surname: { $regex: keyword, $options: 'i' } },
          ]
        }, { firstname: 1, surname: 1, profilePicture: 1 }
       )
       return users
    }

    public async AssignActionsToRole(role: string, rexource: string, actions: string[])
    {
       
    }

    public async newsLetter(email: string)
    {
        const haSubscribed = await User.findOne({ email: email })
        if(haSubscribed)
        {
          responseFormat('User already subscribed', 400, null)
        }
        const hasAnonymouseSubscribed = await Newsletter.findOne({ email: email })
        if(hasAnonymouseSubscribed)
        {
          responseFormat(`anonymous with email ${email} already subscribed`, 400, null)
        }
        await Newsletter.create({ email })
        return
        // const subscriber = new User()
        // subscriber.set('newsletter.registered', false)
        // subscriber.set('newsletter.email', email)
    }

    public async subscribers()
    {
      //  return await Newsletter.find(
      //     { deletedAt: null },
      //     { email: 1 }
      //  )  
       const susbcriptions = await paginate(Newsletter, { deletedAt: null }, { page: 1, limit: 5, sort: { _id: 1 } }, 'email -_id', '')    
       return susbcriptions
    }

    public async fastResponse(firstname: string, surname: string, phone: string, email: string, message: string)
    {
       await fastForm.create({firstname, surname, phone, email, message})
       return       
    }


    // Inside your controller
    // const getUsers = async (req, res) => {
    //   const { page, limit } = req.query;
      
    //   // Use the reusable function
    //   const result = await paginate(UserModel, { active: true }, { 
    //     page: parseInt(page), 
    //     limit: parseInt(limit),
    //     sort: { createdAt: -1 } 
    //   });
      
    //   res.json(result);
    // };

    public async Staffs()
    {
       return await User.find({ userType: 'admin' }, '_id firstname surname phone email status passport role department')
       .sort({ _id: -1 })
       .populate(
          [
            { path: 'department', select: '_id name' },
            { path: 'role', select: '_id name' }
          ]
        );
    }

    // {[x: string]: string; firstname: string, surname: string, phone: string, email: string, department: string }
    public async addStaff(user: { firstname: string, surname: string, phone: string, email: string, department: string })
    {
      const doesDepartmentExist = await Department.findById(user?.department)
      if(!doesDepartmentExist)
      {
        responseFormat('Invalid parameter passed', 400, null)
      }
      const adminRole = Role.findOne({ name: 'admin' })
      Object.assign(user, { userType: 'admin' })
      Object.assign(user, { password: 'password' })

      // console.log(user)
      // return user

      const newUser = await User.create(user)
      await User.findOneAndUpdate({ _id: newUser._id }, { $set: { status: 'active' } })
      return newUser?.firstname + ' ' + newUser?.surname + ' ' + ' successfully created'
    }

    public async updateStaff(user: { user: string, firstname: string, surname: string, phone: string, email: string, department: string })
    {
      const doesUserExist = await User.findById(user?.user)
      if(!doesUserExist)
      {
        responseFormat('Invalid parameter passed', 400, null)
      }

      const doesDepartmentExist = await Department.findById(user?.department)
      if(!doesDepartmentExist)
      {
        responseFormat('Invalid parameter passed', 400, null)
      }
      const newUser = await User.findOneAndUpdate({ _id: user?.user }, { $set: { firstname: user?.firstname, surname: user?.surname, email: user?.email, phone: user?.phone, department: user?.department } })
      return newUser?.firstname + ' ' + newUser?.surname + ' ' + ' successfully updated'
    }

    public async act(user: string, status: string)
    {
       const u: string = ''

       const doesUserExist = await User.findById(user)
       if(!doesUserExist)
       {
         responseFormat('Invalid parameter passed', 400, null)
       }
       await User.findOneAndUpdate({ _id: user }, { $set: { status: status } })
       return status + ' action placed on ' + doesUserExist?.firstname + ' ' + doesUserExist?.surname
    }

    public async assign(user: string, role: string)
    {
      const doesUserExist = await User.findById(user)
      if(!doesUserExist)
      {
        responseFormat('Invalid parameter passed', 400, null)
      }       
      const doesRoleExist = await Department.findOne({ _id: role })
      if(!doesRoleExist)
      {
        responseFormat('Invalid role parameter passed', 400, null)
      } 

      await User.findOneAndUpdate({ _id: user }, { $set: { role: role } })
      const message: string = doesUserExist?.firstname + ' ' + doesUserExist?.surname + ' has been assigned the ' +  doesRoleExist?.name + ' role'
      return message
    }

    public async withdraw(user: string)
    {
      const doesUserExist = await User.findById(user)
      if(!doesUserExist)
      {
        responseFormat('Invalid parameter passed', 400, null)
      }

      const defaultRole = await Role.findOne({ name: 'default' })
      if(!defaultRole)
      {
        responseFormat('Withdrawing user role failed', 400, null)
      }

      await User.findOneAndUpdate({ _id: user }, { $set: { role: defaultRole?._id } })
      const message: string = doesUserExist?.firstname + ' ' + doesUserExist?.surname + ' has been assigned the least default role'
      return message
    }

    public async actOnStaff(user: string, status: string)
    {
      const Uzer = await User.findOne({ _id: user })
      if(!Uzer)
      {
        responseFormat('Error setting new password', 400, null)
      }
      const staffToUpdate = await User.findOneAndUpdate({ _id: user }, { $set: { status: status } })
      return staffToUpdate?.firstname + ' ' + staffToUpdate?.surname + ' ' + status
    }

    public async assignRoleToUser(user: string, status: string)
    {
      const Uzer = await User.findOne({ _id: user })
      if(!Uzer)
      {
        responseFormat('Error setting new password', 400, null)
      }      
    }

    public async withDrawRoleFromUser(user: string, status: string)
    {
      const Uzer = await User.findOne({ _id: user })
      if(!Uzer)
      {
        responseFormat('Error setting new password', 400, null)
      }      
    }

    public async restrict(user: string, role: string)
    {
      const Uzer = await User.findOne({ _id: user })
      if(!Uzer)
      {
        responseFormat('Invalid parameter passed', 400, null)
      } 
      
      const theRole = await Role.findOne({ _id: role })
      if(!theRole)
      {
        responseFormat('Invalid parameter passed', 400, null)
      }   

      await User.findOneAndUpdate({ _id: user }, { $set: { role: role } })
      return
    }

    public async dashboard(): Promise<Error | string | any>
    {
      const totalOffer: string = '22,000,000'
      const TotalEarnings: string = '54,000'
      const completedTransaction: string = '45,000'
      const TotalPendingTransaction: string = '805,000'
      const offers: string = '458,659'
      const pendingOffer: string = '345'
      const cancelledOffers: string = '1004'
      const engagements: string = '987'
      const cancelledEngagement: string = '245'
      const technicians: string = '420'
      const employers: string = '3100'
      const promotions: string = '340'
      const tvet: string = '100'
      const agents: string = '210'
      const partners: string = '12'
      const advert: string = '450'
      const users: string = '5,2000'
      const staffs: string = '46'
      const pendingUsers: string = '850'
      const apprentice: string = '400'     
      const blogPost: string = '235'

      const admin = [
        { 'text': 'Total Offer', 'nos': totalOffer },
        { 'text': 'Total Earnings', 'nos': TotalEarnings },
        { 'text': 'Total Completed Transaction', 'nos': completedTransaction },
        { 'text': 'Total Pending Transaction', 'nos': TotalPendingTransaction },
        { 'text': 'Offers', 'nos': offers },
        { 'text': 'Pending Offers', 'nos': pendingOffer },
        { 'text': 'Cancelled Offer', 'nos': cancelledOffers },
        { 'text': 'Engagement', 'nos': engagements },
        { 'text': 'Cancelled Engagement', 'nos': cancelledEngagement },
        { 'text': 'Promotions', 'nos': promotions },
        { 'text': 'Advert', 'nos': advert }      
      ]

      const user = [
        { 'text': 'Technicians', 'nos': technicians },
        { 'text': 'Employers', 'nos': employers },
        { 'text': 'Tvet', 'nos': tvet },
        { 'text': 'Agents', 'nos': agents },
        { 'text': 'Partners', 'nos': partners },
        { 'text': 'Users', 'nos': users },
        { 'text': 'Staffs', 'nos': pendingUsers },
        { 'text': 'Pending Users', 'nos': pendingUsers },
        { 'text': 'Apprentice', 'nos': apprentice },
        { 'text': 'Blog Post', 'nos': blogPost },  
      ]

      if(1 > 1)
      {
        for (let index = 0; index < user.length; index++) 
        {
          admin.push(user[index]) 
          // Object.assign(admin, { user[index] })          
        }               
      }

      return admin
    }

    

}

export default UserService;