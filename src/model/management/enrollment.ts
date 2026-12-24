import mongoose, { model, Schema } from 'mongoose';


 const EnrollmentSchema = new Schema(
     { 
        training:       {  type: mongoose.Schema.Types.ObjectId, ref: 'Training', required : [true, 'profession is required'] },
        profession:     {  type: mongoose.Schema.Types.ObjectId, ref: 'Profession', required : [true, 'profession is required'] },
        startDate:      {  type : Date, required : [true, 'start date is required'] },
        endDate:        {  type : Date, required : [true, 'end date is required'] },
        status:         {  type : Boolean, default: false },
        charge:         {  type : String, maxlength : 20, default: 'free' },
        deletedAt:      {  type : Date, default : null  },
     },
     { timestamps : true }
 );
 
 export default model<any>('Enrollment', EnrollmentSchema)