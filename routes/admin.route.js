import e from 'express';
import { authorizeRoles } from '../middleware/authorize.js';
import { assignCoadmin } from '../controllers/admin.controller.js';
import { verifyAuth } from '../middleware/verifyAuth.js';


const router = e.Router();

router.post('/assignCoadmin',verifyAuth,authorizeRoles('admin'), assignCoadmin);



export default router;