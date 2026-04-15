import { pool, query } from '../config/db.js';

export const castVote = async (req, res, next) => {
  const client = await pool.connect();

  try {
    const voter_id = req.user.id;
    const { election_id, candidate_id } = req.body;

    await client.query('BEGIN');

    const electionResult = await client.query('SELECT * FROM ELECTION WHERE election_id = $1', [election_id]);
    const election = electionResult.rows[0];

    if (!election) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'Election not found' });
    }

    if (election.status !== 'active') {
      await client.query('ROLLBACK');
      return res.status(400).json({ message: 'Voting is not active for this election' });
    }

    const candidateResult = await client.query(
      'SELECT candidate_id FROM CANDIDATE WHERE candidate_id = $1 AND election_id = $2',
      [candidate_id, election_id]
    );
    if (candidateResult.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ message: 'Candidate does not belong to this election' });
    }

    const existingVote = await client.query('SELECT vote_id FROM VOTE WHERE voter_id = $1 AND election_id = $2', [
      voter_id,
      election_id,
    ]);

    if (existingVote.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(409).json({ message: 'You already voted in this election' });
    }

    const voteInsert = await client.query(
      `INSERT INTO VOTE (voter_id, election_id, candidate_id)
       VALUES ($1, $2, $3)
       RETURNING vote_id, vote_time`,
      [voter_id, election_id, candidate_id]
    );

    await client.query('COMMIT');

    return res.status(201).json({
      message: 'Vote cast successfully',
      vote: voteInsert.rows[0],
    });
  } catch (error) {
    await client.query('ROLLBACK');
    return next(error);
  } finally {
    client.release();
  }
};

export const getVoteStatus = async (req, res, next) => {
  try {
    const voter_id = req.user.id;
    const { election_id } = req.params;

    const statusResult = await query(
      `SELECT vote_id, candidate_id, vote_time
       FROM VOTE
       WHERE voter_id = $1 AND election_id = $2`,
      [voter_id, election_id]
    );

    const hasVoted = statusResult.rows.length > 0;

    return res.json({
      election_id: Number(election_id),
      hasVoted,
      vote: hasVoted ? statusResult.rows[0] : null,
    });
  } catch (error) {
    return next(error);
  }
};
