import mongoose, { Schema, model }   from 'mongoose';

export const saltRounds = 4;

const JObSchema = new Schema(
    {
        user:            {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        title:           {  type: String, default: null, uppercase: true  },
        status:          {  type : String, enum: ['active', 'cancelled', 'flagged'], default : "active", lowercase  : true },
        information:     {  type: String, max: 30, trim: true, required : [true, 'information is required']},
        tag:             {  type: [String], default: null, uppercase: true  },
        deletedAt:       {  type : Date, default: null  },
    },
    { timestamps: true }
);


export default model<any>('Job', JObSchema)

