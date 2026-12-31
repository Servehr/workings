import mongoose, { Schema, model }   from 'mongoose';
import IUser from '@/interfaceIUser';


const adSchema = new Schema(
    { 
        name:           {  type: String, default: null },
        url:            {  type: String, default: null },
        status:         {  type : String, enum: ['pending', 'suspended', 'active'], default : "pending", lowercase  : true },
        createdAt:      {  type : Date, default: null  },
        expiresAt:      {  type : Date, default: null  }
    }
);

const ProfileSchema = new Schema(
    { 
        passport:       {  type: String, default: null },
        department:     {  type: String, default: null },
        role:           {  type : String, enum: ['pending', 'suspended', 'active'], default : "pending", lowercase  : true },
        longitude:      {  type: String, required: [false, 'longitude is required'] },
        latitude:       {  type: String, required: [false, 'latitude is required'] },
        country:        {  type: String, required: [false, 'country is required'] },
        state:          {  type: String, required: [false, 'state is required'] },
        location:       {  type: String, required: [false, 'location is required'] },          
        residentAddress:{  type: String, required: [false, 'your resident address is required'] },
        advert:         adSchema,      
        deletedAt:      {  type : Date, default: null  }
    },
    { timestamps: true }
);

ProfileSchema.pre('save', async function(next)
{
    next();
})

ProfileSchema.post('save', function(error: any, doc: any, next: any)
{
    // do something;
    next();
});

export default model<IUser>('Profile', ProfileSchema)

