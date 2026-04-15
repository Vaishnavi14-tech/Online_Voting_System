import { Router } from 'express';
import { castVote, getVoteStatus } from '../controllers/voteController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import { castVoteValidator } from '../validators/voteValidators.js';

const router = Router();

router.post('/', authenticate, authorize('voter'), castVoteValidator, validateRequest, castVote);
router.get('/status/:election_id', authenticate, authorize('voter'), getVoteStatus);

export default router;
