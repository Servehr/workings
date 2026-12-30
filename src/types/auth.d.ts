import { IAuthPayload } from '@/middleware/interface/IAuthPalyload';
import { CustomJwtPayload } from '../path/to/types';

declare global 
{
  namespace Express 
  {
    interface Request 
    {
      user?: IAuthPayload;
    }
  }
}
