import { body } from 'express-validator';

export const castVoteValidator = [
  body('election_id').isInt({ min: 1 }).withMessage('Valid election_id is required'),
  body('candidate_id').isInt({ min: 1 }).withMessage('Valid candidate_id is required'),
];
