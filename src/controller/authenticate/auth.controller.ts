import { Router, Request, Response, NextFunction } from "express"
import IController from "@/interfaceIController"
import HttpException from "@/exception/http.exception"
import AuthService from "@/service/auth.service"
import { IsAuthenticated } from "@/middleware/isAuthenticated"
import { createToken } from "@/helper/token"
import { ValidateNewUser } from "@/validations/auth/ValidateNewUser"
import { CreateUserDto } from "@/validations/auth/dto/create-user.dto"
import { errorProps, errorResponse } from "@/utils/response-format"
import user from "@/model/user"



class AuthController implements IController {

    public path = '/auth';
    public router = Router();
    private authService = new AuthService();

    constructor()
    {
        this.initializeRoutes()
    }

    private initializeRoutes(): void
    {
        this.router.get(`${this.path}/testing`,
            // validateMiddleware(validate.testing),
            this.testing
        )
        this.router.post(`${this.path}/register`,
            // ValidateNewUser(CreateUserDto),
            this.register
        )
        this.router.post(`${this.path}/login`,
            // validateMiddleware(validate.login),
            this.login
        )
        this.router.get(`${this.path}/activate-account/:hash`,
            // validateMiddleware(validate.login),
            this.activate
        )
        this.router.post(`${this.path}/forgot`,
            // validateMiddleware(validate.login),
            this.forgot
        )
        this.router.get(`${this.path}/verify-account/:hash`,
            // validateMiddleware(validate.login),
            this.verifyAccount
        )
        this.router.post(`${this.path}/reset-password`,
            // validateMiddleware(validate.login),
            this.resetPassword
        )
        this.router.post(`${this.path}/logout`,
            IsAuthenticated,
            // validateMiddleware(validate.login),
            this.logout
        )
        this.router.post(`${this.path}/is-user-in-session`, 
            IsAuthenticated, 
            this.isInSession
        )
        this.router.post(`${this.path}/create-staff`, 
            IsAuthenticated, 
            this.createStaff
        )
        this.router.post(`${this.path}/modify-staff`, 
            IsAuthenticated, 
            this.modifyStaff
        )
        this.router.post(`${this.path}/act-on-staff`, 
            IsAuthenticated, 
            this.actionOnStaff
        )

    }

    private testing = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        
        res.status(200).json("I got tested")
    }

    private register = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<Response | void> => {
        try 
        {
            const { 
                    firstname, surname, phone, email, password, category, ninImage, passportImage
            } = req?.body
            // console.log(req?.body)
            let userType: string = category?.toLowerCase()
            await this.authService.register(
               firstname, surname, phone, email, password, category, ninImage, passportImage
            )
            return res.sendSuccess({}, 'Registration successful, activation mail has been sent to you');

        } catch (error: any) {

            let err = JSON.parse(error.message)
            const { errMsg, code, data } = errorProps(err)
            res.sendError(errMsg, code, data)
        }
    }

    private login = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {
        try {
            const { email, password } = req.body
            const newUser = await this.authService.login(email, password)
            return res.sendSuccess(newUser, `Authentication Successful`);
        } catch (error: any) {

            let err = JSON.parse(error.message)
            const { errMsg, code, data } = errorProps(err)
            res.sendError(errMsg, code, data)
        }
    }

    private activate = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {
        try 
        {
            const hash = req.params.hash
            await this.authService.activateUserAccount(hash)
            const { FRONTEND_URL } = process.env
            res.redirect(FRONTEND_URL+'auth/login')

        } catch (error: any) {

            let err = JSON.parse(error.message)
            const { errMsg, code, data } = errorProps(err)
            res.sendError(errMsg, code, data)
        }
    }

    private logout = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {
        try 
        {
           req.session.destroy(err => 
           {
              if(err) 
              {
                return res.status(500).send('Could not log out')
              }
              res.clearCookie('connect.sid'); // Clear the session ID cookie from the client
              res.send('Logged out successfully');
           })
        } catch (error: any) {
            next(new HttpException(400, "Operation failed"));
        }
    }

    private isInSession = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {
        let fullname: string = req.session.user?.firstname + ' ' + req.session.user?.surname
        res.status(200).json(fullname)
    }

    private forgot = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {
        try 
        {
            const { email } = req.body
            await this.authService.forgot(email)
            return res.sendSuccess('Reset link sent to email', ``);

        } catch (error: any) {

            let err = JSON.parse(error.message)
            const { errMsg, code, data } = errorProps(err)
            res.sendError(errMsg, code, data)
        }
    }

    private verifyAccount = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {
        const { FRONTEND_URL } = process.env
        try 
        {
            const hash = req.params.hash
            const resetUserPassword = await this.authService.verifyUser(hash)
            res.redirect(FRONTEND_URL+'auth/new-password?new='+resetUserPassword)

        } catch (error: any) {
            res.redirect(FRONTEND_URL+'auth/login')
        }
    }

    private resetPassword = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {
        
        try 
        {
          const { password, cPassword, user } = req?.body
          if(password !== cPassword)
          {                
             let RESPONSE: { message: string, statusCode: number, data: any } = {
                message: 'Password do not match',
                statusCode: 404,
                data: null
             }
             throw new Error(JSON.stringify(RESPONSE))
          }

          const passwordReset = await this.authService.resetPassword(password, user)
          return res.sendSuccess('Reset link sent to email', passwordReset);

        } catch (error: any) {
            
            let err = JSON.parse(error.message)
            const { errMsg, code, data } = errorProps(err)
            res.sendError(errMsg, code, data)          
        }
    }

    private createStaff = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {

        try 
        {
           const { staff } = req?.body;
           const newStaff = await this.authService.creatStaff(staff)   
           return res.sendSuccess(newStaff, ""); 

        } catch (error) {
            errorResponse(res, error)   
        }
    }

    private modifyStaff = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {

        try 
        {
           const { staff } = req?.body;
           const modifiedStaff = await this.authService.modifyStaff(staff)   
           return res.sendSuccess(modifiedStaff, ""); 

        } catch (error) {
            errorResponse(res, error)   
        }
    }

    private actionOnStaff = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<any> => {

        try 
        {
           const { user, status } = req?.body;
           const action = await this.authService.actOnStaff(user, status)   
           return res.sendSuccess(action, ""); 

        } catch (error) {
            errorResponse(res, error)   
        }
    }



}

export default AuthController;