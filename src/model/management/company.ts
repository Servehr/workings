import mongoose, { model, Schema } from 'mongoose';


 const CompanySchema = new Schema(
     { 
        name:           {  type : String, maxlength : 130, unique : true, required : [true, 'company name is required'] },
        logo:           {  type : String, maxlength : 1000, required : [true, 'logo is required'] },
        website:        {  type : String, maxlength : 130, unique : true  },
        telephone:      {  type : String, maxlength : 60, required : [true, 'telephone is required'] },
        partner:        {  type : Boolean, default: false },
        address:        {  type : String, maxlength : 500, unique : true, required : [true, 'address is required'] },
        //  page:           [  { type: mongoose.Schema.Types.ObjectId, ref: 'Page', default: [] }  ],
        deletedAt:      {  type : Date, default : null  },
     },
     { timestamps : true }
 );
 
 export default model<any>('Company', CompanySchema)