import mongoose, { Schema, model }   from 'mongoose';

const OfferCommentSchema = new Schema(
    {
       user:            {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
       comment:         {  type: String, default: null },
       status:          {  type : String, enum: ['seen', 'accepted', 'rejected'], default : null, lowercase  : true },
       deletedAt:       {  type : Date, default: null  },
    },
    { timestamps: true }
);

export default model<any>('OfferComment', OfferCommentSchema)

