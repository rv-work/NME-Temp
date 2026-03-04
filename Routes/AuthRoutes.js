import express from 'express';
import { Login, Signup , CheckAuth, Logout } from '../Controllers/AuthController.js';
import { uploadImage } from '../Middleware/Multer.js';

const authRouter = express.Router();

authRouter.post('/signup', uploadImage.single('coverImage') , Signup);
authRouter.post('/login', Login);
authRouter.get('/logout', Logout);
authRouter.get('/check', CheckAuth);

export default authRouter;
