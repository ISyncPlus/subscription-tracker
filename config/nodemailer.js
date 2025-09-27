import nodemailer from 'nodemailer';
import { EMAIL_PASSWORD } from './env.js';

export const accountEmail = 'isyncpluss@gmail.com';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587, // use 465 only if you must, but 587 is recommended
  secure: false, // true for port 465, false for 587
  auth: {
    user: accountEmail,
    pass: EMAIL_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false, // helps avoid "Greeting never received" in some cases
  },
});

export default transporter;
