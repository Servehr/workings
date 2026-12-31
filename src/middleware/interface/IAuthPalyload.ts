import jwt, { JwtPayload } from 'jsonwebtoken';

export interface IAuthPayload extends JwtPayload 
{
  userId: string;
  firstname: string;
  surname: string;
  passport: string;
  userType: any;
}
