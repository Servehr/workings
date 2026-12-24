import mongoose, { Schema, model }   from 'mongoose';
import bcrypt from 'bcrypt';
import IUser from '@/interfaceIUser';

export const saltRounds = 4;

const adSchema = new Schema(
    { 
        name:           {  type: String, default: null },
        ad:             {  type: String, default: null },
        status:         {  type : String, enum: ['pending', 'suspended', 'active'], default : "pending", lowercase  : true },
        createdAt:      {  type : Date, default: null  },
        expiresAt:      {  type : Date, default: null  }
    }
);

const UserSchema = new Schema(
    {
        firstname:       {  type: String, max: 30, trim: true, lowercase: true, required : [true, 'Firstname is required'] },
        surname:         {  type: String, max: 30, trim: true, lowercase: true, required : [true, 'Surname is required']},
        phone:           {  type: String, max: 30, lowercase: true, trim: true, required : [true, 'Phone Number is required'] },
        email:           {  type : String, max : 30, lowercase  : true, trim  : true, unique: true, required : [true, 'Email is required'] },
        password:        {  type : String, required : [true, 'Password is required'] },
        status:          {  type : String, enum: ['pending', 'suspend', 'active', 'exit', 'sack', 'relieve'], default : "pending", lowercase  : true },
        userType:        {  type : String, enum: ['guest', 'admin', 'technician'], default : "guest", lowercase  : true },
        lastLoggedIn:    {  type: Date,  default: '' },
        passport:        {  type : String, default: null },
        first_timer:     {  type: Boolean, default: false  },
        nin:             {  type : String, default: null },
        // skills:          [  {  type: mongoose.Schema.Types.ObjectId, ref: 'Category', required : [true, 'at least a division is required'] }],
        entity:          {  type : String, enum: ['individual', 'company', 'staff', null], default : null, lowercase  : true },
        // category:        {  type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
        department:      {  type: mongoose.Schema.Types.ObjectId, ref: 'Department', lowecase: true, default: null },
        role:            {  type: mongoose.Schema.Types.ObjectId, ref: 'Role', lowecase: true, default: null },
        resetPassword:   {  type: mongoose.Schema.Types.ObjectId, ref: 'ResetPassword', lowecase: true },
        activateAccount: {  type: mongoose.Schema.Types.ObjectId, ref: 'ActivateAccount', lowecase: true },
        longitude:       {  type: String, required: [false, 'longitude is required'] },
        latitude:        {  type: String, required: [false, 'latitude is required'] },
        country:         {  type: String, required: [false, 'country is required'] },
        state:           {  type: String, required: [false, 'state is required'] },
        location:        {  type: String, required: [false, 'location is required'] },
        addres:          {  type: String, required: [false, 'addres is required'] },
        // newsletter:      {
        //                     registered: { type: Boolean, default: false },  
        //                     email:  {  type : String, max : 30, default: null, lowercase  : true, trim  : true, unique: true, required : [true, 'Email is required'] },
        //                  },
        // newsletter:      {  type: mongoose.Schema.Types.ObjectId, ref: 'Newsletter', lowecase: true, default: null },
        advert:          adSchema,
        company:         {  type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
        deletedAt:       {  type : Date, default : Date.now  },
    },
    { timestamps: true }
);

UserSchema.pre('save', async function(next)
{
    if(!this.isModified('password'))
    {
        return next();
    }
    const hash = await bcrypt.hash(this.password, saltRounds);
    this.password = hash;
    next();
})

UserSchema.methods.isValidPassword = async function(password: string): Promise<Error | boolean>
{
   return await bcrypt.compare(password, this.password);
}

UserSchema.post('save', function(error: any, doc: any, next: any)
{
    // do something;
    next();
});

export default model<IUser>('User', UserSchema)

