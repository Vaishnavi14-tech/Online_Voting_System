import { body } from 'express-validator';

export const registerValidator = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('address').optional().trim(),
  body('age').isInt({ min: 18 }).withMessage('Age must be at least 18'),
  body('constituency_id').isInt({ min: 1 }).withMessage('Valid constituency_id is required'),
];

export const loginValidator = [
  body('password').notEmpty().withMessage('Password is required'),
  body('role').isIn(['admin', 'voter']).withMessage('Role must be admin or voter'),
  body('email')
    .if(body('role').equals('voter'))
    .isEmail()
    .withMessage('Valid voter email is required'),
  body('username')
    .if(body('role').equals('admin'))
    .notEmpty()
    .withMessage('Admin username is required'),
];
