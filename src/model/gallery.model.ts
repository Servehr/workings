import mongoose, { model, Schema } from 'mongoose';

 
const GallerySchema = new Schema(
    { 
        user:          {  type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        url:           { type: String },
        coverImage:    { type: Boolean },
        faceImage:     { type: String }
    },
    { timestamps : true }
);

export default model<any>('Gallery', GallerySchema) 