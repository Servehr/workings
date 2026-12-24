import mongoose, { model, Schema } from 'mongoose';


 const ProfessionSchema = new Schema(
     { 
        name:           {  type : String, maxlength : 100, unique : true, required : [true, 'title is required'] },
        enrollment:     {  type: mongoose.Schema.Types.ObjectId, ref: 'Enrollment' },
        description:    {  type : String, maxlength : 1000, required : [true, 'description is required'] },
        toLearn:        {  type : String, maxlength : 1000, required : [true, 'toLearn is required'] },
        benefit:        {  type : String, maxlength : 1000, required : [true, 'benefit is required'] },
        deletedAt:      {  type : Date, default : null  },
     },
     { timestamps : true }
 );
 
 export default model<any>('Profession', ProfessionSchema)