import { Router } from 'express';
import { addCandidate, addParty, addPosition, createElection } from '../controllers/adminController.js';
import { getElectionResults } from '../controllers/resultController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { validateRequest } from '../middleware/validate.js';
import {
  candidateValidator,
  electionValidator,
  partyValidator,
  positionValidator,
} from '../validators/adminValidators.js';

const router = Router();

router.use(authenticate, authorize('admin'));

router.post('/elections', electionValidator, validateRequest, createElection);
router.post('/parties', partyValidator, validateRequest, addParty);
router.post('/positions', positionValidator, validateRequest, addPosition);
router.post('/candidates', candidateValidator, validateRequest, addCandidate);
router.get('/results/:election_id', getElectionResults);

export default router;
