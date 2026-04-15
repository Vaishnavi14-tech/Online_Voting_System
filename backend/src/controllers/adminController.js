import { query } from '../config/db.js';

export const createElection = async (req, res, next) => {
  try {
    const { election_name, description, start_date, end_date, status } = req.body;
    const admin_id = req.user.id;

    const result = await query(
      `INSERT INTO ELECTION (election_name, description, start_date, end_date, status, admin_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [election_name, description || null, start_date, end_date, status || 'upcoming', admin_id]
    );

    return res.status(201).json({ message: 'Election created', election: result.rows[0] });
  } catch (error) {
    return next(error);
  }
};

export const addParty = async (req, res, next) => {
  try {
    const { party_name, symbol, description } = req.body;

    const result = await query(
      `INSERT INTO PARTY (party_name, symbol, description)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [party_name, symbol || null, description || null]
    );

    return res.status(201).json({ message: 'Party added', party: result.rows[0] });
  } catch (error) {
    return next(error);
  }
};

export const addPosition = async (req, res, next) => {
  try {
    const { position_name, description } = req.body;

    const result = await query(
      `INSERT INTO POSITION (position_name, description)
       VALUES ($1, $2)
       RETURNING *`,
      [position_name, description || null]
    );

    return res.status(201).json({ message: 'Position added', position: result.rows[0] });
  } catch (error) {
    return next(error);
  }
};

export const addCandidate = async (req, res, next) => {
  try {
    const { name, bio, photo, election_id, party_id, position_id } = req.body;

    const result = await query(
      `INSERT INTO CANDIDATE (name, bio, photo, election_id, party_id, position_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [name, bio || null, photo || null, election_id, party_id, position_id]
    );

    return res.status(201).json({ message: 'Candidate added', candidate: result.rows[0] });
  } catch (error) {
    return next(error);
  }
};
