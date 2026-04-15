import { Router } from 'express';
import { login, registerVoter } from '../controllers/authController.js';
import { validateRequest } from '../middleware/validate.js';
import { loginValidator, registerValidator } from '../validators/authValidators.js';

const router = Router();

router.post('/register', registerValidator, validateRequest, registerVoter);
router.post('/login', loginValidator, validateRequest, login);

export default router;
