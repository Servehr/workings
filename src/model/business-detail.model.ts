import mongoose, { Schema, model }   from 'mongoose';
import bcrypt from 'bcrypt';
import IUser from '@/interfaceIUser';


const BussinessAdSchema = new Schema(
    { 
        name:           {  type: String, default: null },
        url:            {  type: String, default: null },
        status:         {  type : String, enum: ['pending', 'suspended', 'active'], default : "pending", lowercase  : true },
        createdAt:      {  type : Date, default: null  },
        expiresAt:      {  type : Date, default: null  }
    }
);

const AlbumSchema = new Schema(
    { 
        name:           {  type: String, default: null },
        gallery:        {  type: mongoose.Schema.Types.ObjectId, ref: 'Gallery', default: null },
        deletedAt:      {  type : Date, default: null  }
    },
    { timestamps: true }
);

const BusinessDetailSchema = new Schema(
    { 
        name:           {  type: String, default: null },
        logo:           {  type : String, required: [true, 'logo is required'] },
        rcc:            {  type: String },
        gallery:        AlbumSchema,
        advert:         BussinessAdSchema,
        type:           {  type : String, enum: ['venture', 'limited', 'co-operate', null], default : null, lowercase: true },
        address:        {  type: String, lowercase: true, required: [false, 'country is required']  },
        longitude:      {  type : String, lowercase: true, required: [false, 'country is required']  },
        latitude:       {  type : String, lowercase: true, required: [false, 'country is required']  },
        country:        {  type: String, required: [true, 'country is required'] },
        state:          {  type: String, required: [true, 'state is required'] },
        location:       {  type: String, required: [true, 'location is required'] },
        deletedAt:      {  type : Date, default: null  }
    },
    { timestamps: true }
);

BusinessDetailSchema.pre('save', async function(next)
{
    next();
})

BusinessDetailSchema.methods.isValidPassword = async function(password: string): Promise<Error | boolean>
{
   return await bcrypt.compare(password, this.password);
}

BusinessDetailSchema.post('save', function(error: any, doc: any, next: any)
{
    // do something;
    next();
});

export default model<IUser>('BusinessDetail', BusinessDetailSchema)

