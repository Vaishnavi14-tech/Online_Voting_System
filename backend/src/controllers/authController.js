import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';
import { signToken } from '../utils/tokens.js';

export const registerVoter = async (req, res, next) => {
  try {
    const { name, email, password, address, age, constituency_id } = req.body;

    const existing = await query('SELECT voter_id FROM VOTER WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'Voter already exists with this email' });
    }

    const constituency = await query('SELECT constituency_id FROM CONSTITUENCY WHERE constituency_id = $1', [
      constituency_id,
    ]);
    if (constituency.rows.length === 0) {
      return res.status(400).json({ message: 'Invalid constituency_id' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const insert = await query(
      `INSERT INTO VOTER (name, email, password, address, age, constituency_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING voter_id, name, email, register_date`,
      [name, email, hashedPassword, address || null, age, constituency_id]
    );

    const voter = insert.rows[0];
    const token = signToken({ id: voter.voter_id, role: 'voter', email: voter.email });

    return res.status(201).json({
      message: 'Voter registered successfully',
      token,
      user: { ...voter, role: 'voter' },
    });
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { role, email, username, password } = req.body;

    if (role === 'voter') {
      const voterResult = await query('SELECT * FROM VOTER WHERE email = $1', [email]);
      const voter = voterResult.rows[0];

      if (!voter) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const isMatch = await bcrypt.compare(password, voter.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = signToken({ id: voter.voter_id, role: 'voter', email: voter.email });
      return res.json({
        message: 'Login successful',
        token,
        user: {
          id: voter.voter_id,
          name: voter.name,
          email: voter.email,
          role: 'voter',
        },
      });
    }

    const adminResult = await query('SELECT * FROM ADMIN WHERE username = $1', [username]);
    const admin = adminResult.rows[0];

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken({ id: admin.admin_id, role: 'admin', username: admin.username });
    return res.json({
      message: 'Login successful',
      token,
      user: {
        id: admin.admin_id,
        name: admin.name,
        email: admin.email,
        username: admin.username,
        role: 'admin',
      },
    });
  } catch (error) {
    return next(error);
  }
};
