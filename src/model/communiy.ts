import mongoose, { model, Schema } from 'mongoose';

 
const CommunitySchema = new Schema(
    { 
       user:       {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },       
       content:    [{  type: mongoose.Schema.Types.ObjectId, ref: 'CommunityComment' }],       
       status:     {  type : String, enum: ['pending', 'suspended', 'active'], default : "pending", lowercase  : true },
       share:      {  type : Number, default: null  },
       like:       {  type : Number, default: null  },
       deletedAt:  {  type : Date, default: null  }
    },
    { timestamps : true }
);

export default model<any>('Community', CommunitySchema) 