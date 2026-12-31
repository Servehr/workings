import { Document } from 'mongoose';

export default interface IUser extends Document 
{
    _id: string;
    firstname: string;
    surname: string;
    phone: string;
    email: string;
    password: string;
    status: string;
    userType: string;
    lastLoggedIn: string;
    token: string;
    role: string;
    passport: string;
    deletedAt: Date;

    isValidPassword(password: string): Promise<Error | boolean>
}