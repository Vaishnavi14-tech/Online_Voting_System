import { Router } from 'express';
import { listCandidatesByElection, listElections } from '../controllers/electionController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, listElections);
router.get('/:election_id/candidates', authenticate, listCandidatesByElection);

export default router;
