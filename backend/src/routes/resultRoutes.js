import { Router } from 'express';
import { getElectionResults } from '../controllers/resultController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/:election_id', authenticate, getElectionResults);

export default router;
