import mongoose, { model, Schema } from 'mongoose';


 const TrainingSchema = new Schema(
     { 
        profession:     {  type: mongoose.Schema.Types.ObjectId, ref: 'Profession', default: null },
        name:           {  type : String, maxlength : 100, unique : true, required : [true, 'title is required'] },
        deletedAt:      {  type : Date, default : null  },
     },
     { timestamps : true }
 );
 
 export default model<any>('Training', TrainingSchema)