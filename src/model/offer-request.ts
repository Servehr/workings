import mongoose, { Schema, model }   from 'mongoose';

const OfferRequestSchema = new Schema(
    {
       user:            {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
       offer:           {  type: mongoose.Schema.Types.ObjectId, ref: 'Offer' },
       askingPrice:     {  type: String, required : [true, 'amount is required']},
       status:          {  type : String, enum: ['seen', 'accepted', 'rejected'], default : null, lowercase  : true },
       comment:         {  type: String, default: '' },
       deletedAt:       {  type : Date, default: null  },
    },
    { timestamps: true }
);

export default model<any>('OfferRequest', OfferRequestSchema)

