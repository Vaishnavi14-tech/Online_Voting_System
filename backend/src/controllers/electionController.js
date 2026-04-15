import { query } from '../config/db.js';

export const listElections = async (req, res, next) => {
  try {
    const elections = await query(
      `SELECT election_id, election_name, description, start_date, end_date, status
       FROM ELECTION
       ORDER BY start_date DESC`
    );

    return res.json(elections.rows);
  } catch (error) {
    return next(error);
  }
};

export const listCandidatesByElection = async (req, res, next) => {
  try {
    const { election_id } = req.params;

    const candidates = await query(
      `SELECT c.candidate_id, c.name, c.bio, c.photo,
              p.party_id, p.party_name, p.symbol,
              pos.position_id, pos.position_name
       FROM CANDIDATE c
       JOIN PARTY p ON c.party_id = p.party_id
       JOIN POSITION pos ON c.position_id = pos.position_id
       WHERE c.election_id = $1
       ORDER BY pos.position_name, c.name`,
      [election_id]
    );

    return res.json(candidates.rows);
  } catch (error) {
    return next(error);
  }
};
