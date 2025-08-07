import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || 'jwtaccesstoken'
const REFRESH_TOKEN_SECRET=process.env.REFRESH_TOKEN_SECRET  || 'jwtrefreshtoken'

export function generateAccessToken(payload: object):string{
    return jwt.sign(payload , ACCESS_TOKEN_SECRET , {expiresIn:'20m'} )
}

export function generateRefreshToken(payload: object):string{
    return jwt.sign(payload , REFRESH_TOKEN_SECRET , {expiresIn:'7d'} )
}

export function verifyToken(token : string){
    return jwt.verify(token , ACCESS_TOKEN_SECRET)
}

export function verifyRefreshToken(token : string){
    return jwt.verify(token , REFRESH_TOKEN_SECRET)
}

