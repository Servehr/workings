import { random } from '@/helper/random';
import mongoose, { Schema, model }   from 'mongoose';

const offerRating = new Schema(
   { 
     user:      {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
     score:      { type : String, enum: ['price', 'location', 'condition'], default : null, lowercase  : true }
   }, 
   { timestamps: true }
);

const offerApproval = new Schema(
   { 
     user:      {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
     status:    {  type: String, enum: ['pending', 'accept', 'decline'], default : 'pending', lowercase  : true },
     comment:   {  type: String, default: '' }
   }, 
   { timestamps: true }
);

const offerReport = new Schema(
   { 
     work:      {  type: mongoose.Schema.Types.ObjectId, ref: 'Artisan' }
   }
);

const skills = new Schema(
   { 
     type:      {  type : String, enum: ['scam', 'maltreatment', 'inhumane'], default : null, lowercase  : true },
     comment:   {  type: String, default: '' }
   }
);

const OfferSchema = new Schema(
    {
      user:         {  type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
      work:         {  type: mongoose.Schema.Types.ObjectId, ref: 'Artisan', default: null },
      title:        {  type: String, required: [true, 'Provide title for offer'] },
      divisions:    [{  type: mongoose.Schema.Types.ObjectId, ref: 'Division' }],
      amount:       {  type: String, required : [true, 'amount is required']},
      skills:       [ skills ],
      noOfWorkers:  {  type: Number, Default: 1  },
      information:  {  type: String, required : [true, 'information is required']},
      request:      [{  type: mongoose.Schema.Types.ObjectId, ref: 'OfferRequest', default: 0 }],
      tag:          {  type: String, trim: true, required: [true, 'tag is required'] },
      floor:        {  type: String, required: [true, 'floor level is required'] },
      status:       {  type: String, enum: ['pending', 'engaged', 'cancelled', 'closed'], default : 'pending', lowercase  : true },
      approval:     offerApproval,
      rating:       [ offerRating ],
      report:       [ offerReport ],
      longitude:    {  type: String, required: [true, 'longitude is required'] },
      latitude:     {  type: String, required: [true, 'latitude is required'] },
      country:      {  type: String, required: [true, 'country is required'] },
      state:        {  type: String, required: [true, 'state is required'] },
      location:     {  type: String, required: [true, 'location is required'] },
      comments:     [{  type: mongoose.Schema.Types.ObjectId, ref: 'OfferComment', default: [] }],
      paymentStatus:{  type: Boolean, default: false },
      expiresAt:    {  type : Date, default: null  },
      address:      {  type: String, required: [true, 'address is required'] },
      deletedAt:    {  type : Date, default: null },
    },
    { timestamps: true }
);

OfferSchema.pre('save', function (next) 
{
  if (this.isNew && !this.tag) 
  {
    // this.tag = 'O'+random.character(6)+random.character(5)+random.character(6)
    // console.log(this.tag)
  }
  next();
});

export default model<any>('Offer', OfferSchema)

