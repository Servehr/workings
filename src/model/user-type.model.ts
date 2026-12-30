import mongoose, { Schema, model }   from 'mongoose';
import { IUserType } from '@/interfaceIUserType';
import { random } from '@/helper/random';
const UserType = mongoose.Schema;

const UserTypeSchema = new UserType(
    { 
        name:           { type : String, maxLength : 25, lowercase: true, required : [true, 'Type name is required'] },
        abbr:           { type : String, maxLength : 25 },
        slug:           { type : String, maxLength : 50 },
        description:    { type : String, maxLength : 255, required : [true, 'Abbreviation for user type is required'] },
        deletedAt:      {  type : Date, default : null  }
    },
    { timestamps : true }
);

UserTypeSchema.pre('save', function (next) {
  // Only generate if the document is new and doesn't already have a code
  if (this.isNew && !this.slug) {
    // Generates a random 6-digit number (100000 to 999999)
    this.slug = random.character(60)
  }
  next();
});

UserTypeSchema.statics.userType = function(userType: string)
{
    return this.where('name').equals(userType).select('_id name abbr');
}

UserTypeSchema.statics.userTypeId = function(userType: string)
{
    return this.where('name').equals(userType).select('_id');
}

export default model<any>('UserType', UserTypeSchema);