import { random } from "@/helper/random";
import Job from "@/model/job";
import User from "@/model/user";
import { paginate } from "@/utils/pagination";
import { responseFormat } from "@/utils/response-format";



class JobService {

    public async jobs(page: number, limit: number): Promise<Error | String | any>
    {
      const fields: string = ''
      const children = 
      {    
         match: { deletedAt: null },
         populate: [
            { path: 'user', select: '_id firstname surname phone email userType profilePicture role' },
            { path: 'category', select: '_id name', populate: { path: 'divisions', select: '_id name' } }
         ]
      }
      return await paginate(Job, { deletedAt: null }, { page: page, limit: limit, sort: { _id: -1 } }, fields, children)    
    }

    public async jobDetail(job: string)
    {
      return await Job.findOne({job}).populate(
        [
          { path: 'user', select: '_id firstname surname phone email userType profilePicture role' },
          { path: 'category', select: '_id name', populate: { path: 'divisions', select: '_id name' } }
        ]
      )
    }

    public async create(job: any): Promise<Error | string | any>
    {
      const user = await User.findOne({ _id: job?.user })
      if(!user)
      {
        responseFormat('Invalid request passed', 400, null)       
      }
      job.tag = random.character(15)
      await Job.create(job)
      let message: string = `${user?.firstname} ${user?.surname} posted a job`
      return message
    }

    public async cancelJob(status: string, job: string): Promise<Error | string | any>
    {
      const JobToCancel = await Job.findOne({ _id: job })
      if(!JobToCancel)
      {
        responseFormat('Invalid request passed', 400, null)        
      }
      await Job.updateOne({ _id: job }, { $set: { status: status } })
      const JobCancelled = await User.findOne({ _id: JobToCancel?.user })
      return `${JobCancelled?.firstname} ${JobCancelled?.surname} canceled job with Tag ID ${JobToCancel?.tag}`      
    }    

    public async removeJob(job: string): Promise<Error | string | any>
    {
      const JobToRemove = await Job.findOne({ _id: job })
      if(!JobToRemove)
      {
        responseFormat('Invalid request passed', 400, null)       
      }
      return await Job.updateOne({ _id: job }, { $set: { deletedAt: Date.now() } })
    }

    public async restoreJob(job: string): Promise<Error | string | any>
    {
      const JobToRemove = await Job.findOne({ _id: job })
      if(!JobToRemove)
      {
        responseFormat('Invalid request passed', 400, null)         
      }
      return await Job.updateOne({ _id: job }, { $set: { deletedAt: null } })
    }

    public async deleteJob(job: string): Promise<Error | string | any>
    {
      const DeleteJob = await Job.findOne({ _id: job })
      if(!DeleteJob)
      {
        responseFormat('Invalid request passed', 400, null)
      }
      return await Job.deleteOne({ _id: job })
    }
    

}

export default JobService;