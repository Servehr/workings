import { random } from '@/helper/random';
import mongoose, { Schema, model }   from 'mongoose';

const offerRating = new Schema(
   { 
     user:      {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
     score:      { type : String, enum: ['price', 'location', 'condition'], default : null, lowercase  : true }
   }
);

const offerReport = new Schema(
   { 
     type:      {  type : String, enum: ['scam', 'maltreatment', 'inhumane'], default : null, lowercase  : true },
     user:      {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
     comment:   {  type: String, default: '' }
   }
);

const OfferSchema = new Schema(
    {
      user:         {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      work:         {  type: mongoose.Schema.Types.ObjectId, ref: 'Artisan' },
      divisions:    {  type: mongoose.Schema.Types.ObjectId, ref: 'Division' },
      amount:       {  type: String, required : [true, 'amount is required']},
      information:  {  type: String, required : [true, 'information is required']},
      request:      {  type: mongoose.Schema.Types.ObjectId, ref: 'OfferRequest' },
      tag:          {  type: String, required: [true, 'tag is required'] },
      status:       {  type: String, enum: ['pending', 'engaged', 'cancelled', 'closed'], default : 'pending', lowercase  : true },
      approval:     {  type: Boolean, default : false, lowercase  : true },
      rating:       [ offerRating ],
      report:       [ offerReport ],
      longitude:    {  type: String, required: [true, 'longitude is required'] },
      latitude:     {  type: String, required: [true, 'latitude is required'] },
      country:      {  type: String, required: [true, 'country is required'] },
      state:        {  type: String, required: [true, 'state is required'] },
      location:     {  type: String, required: [true, 'location is required'] },
      expiresAt:    {  type : Date, default: null  },
      addres:       {  type: String, required: [true, 'addres is required'] },
      deletedAt:    {  type : Date, default: null },
    },
    { timestamps: true }
);

OfferSchema.pre('save', function (next) 
{
  if (this.isNew && !this.tag) 
  {
    this.tag = 'O'+random.character(6)+random.character(5)+random.character(6)
  }
  next();
});

export default model<any>('Offer', OfferSchema)

