import e from 'express';
import { signup, login, forgotPassword, resetPassword, verifyOtp } from '../controllers/auth.controller.js';
import { validateSignup, validateLogin, validateForgotPassword, validateResetPassword, validateOTP} from '../validators/authValidations.js';
import { handleValidationErrors } from '../middleware/handleValidations.js';
import { rateLimiter } from '../utils/rateLimiter.js';
import { verifyAuth } from '../middleware/verifyAuth.js';


const router = e.Router();


router.post("/signup", validateSignup,handleValidationErrors,rateLimiter, signup)
router.post("/login", validateLogin,handleValidationErrors,rateLimiter, login);
router.post("/forgotPassword",validateForgotPassword,handleValidationErrors,rateLimiter, forgotPassword);
router.post("/verifyOtp", validateOTP, handleValidationErrors, rateLimiter,verifyOtp);
router.post("/resetPassword",verifyAuth, validateResetPassword, handleValidationErrors, resetPassword);  


export default router;