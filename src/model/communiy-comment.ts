import mongoose, { model, Schema } from 'mongoose';


const CommunityCommentReply = new Schema(
   { 
     user:       {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
     comment:    {  type: String, default: null },
     status:     {  type : String, enum: ['pending', 'suspended', 'active'], default : "pending", lowercase  : true },
     like:       {  type : Number, default: null  },
     deletedAt:  {  type : Date, default: null  }
   }
);

const communityCommentSchema = new Schema(
    { 
       user:       {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
       comment:    {  type: String, default: null },
       status:     {  type : String, enum: ['pending', 'suspended', 'active'], default : "pending", lowercase  : true },
       reply:      [  CommunityCommentReply ],
       like:       {  type : Number, default: null  },
       deletedAt:  {  type : Date, default: null  }
    },
    { timestamps : true }
);

export default model<any>('CommunityComment', communityCommentSchema) 