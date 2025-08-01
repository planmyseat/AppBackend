import User from '../model/user.model.js';
import jwt from 'jsonwebtoken';
import { sendOtpEmail } from '../utils/mailer.js';
import bcrypt from 'bcrypt';

export const assignCoadmin = async (req,res)=>{
 res.send("Coadmin assigned successfully");
}