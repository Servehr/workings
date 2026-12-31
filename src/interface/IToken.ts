import { Schema } from "mongoose"

interface IToken extends Object
{
    userId: Schema.Types.ObjectId,
    firstname: string,
    surname: string,
    passport: string,
    userType: string
}

export default IToken;