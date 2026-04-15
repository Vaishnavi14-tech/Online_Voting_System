import { body } from 'express-validator';

export const electionValidator = [
  body('election_name').trim().notEmpty().withMessage('Election name is required'),
  body('description').optional().trim(),
  body('start_date').isISO8601().withMessage('start_date must be a valid date'),
  body('end_date').isISO8601().withMessage('end_date must be a valid date'),
  body('status').optional().isIn(['upcoming', 'active', 'completed']),
];

export const partyValidator = [
  body('party_name').trim().notEmpty().withMessage('Party name is required'),
  body('symbol').optional().trim(),
  body('description').optional().trim(),
];

export const positionValidator = [
  body('position_name').trim().notEmpty().withMessage('Position name is required'),
  body('description').optional().trim(),
];

export const candidateValidator = [
  body('name').trim().notEmpty().withMessage('Candidate name is required'),
  body('bio').optional().trim(),
  body('photo').optional().trim(),
  body('election_id').isInt({ min: 1 }).withMessage('Valid election_id is required'),
  body('party_id').isInt({ min: 1 }).withMessage('Valid party_id is required'),
  body('position_id').isInt({ min: 1 }).withMessage('Valid position_id is required'),
];
