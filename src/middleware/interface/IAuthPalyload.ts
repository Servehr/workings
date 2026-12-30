import jwt, { JwtPayload } from 'jsonwebtoken';

export interface IAuthPayload extends JwtPayload 
{
  _id: string;
  firstname: string;
  surname: string;
  email: string;
  userType: any;
}
