import { query } from '../config/db.js';

export const getElectionResults = async (req, res, next) => {
  try {
    const { election_id } = req.params;

    const electionCheck = await query('SELECT election_id, election_name, status FROM ELECTION WHERE election_id = $1', [
      election_id,
    ]);

    if (electionCheck.rows.length === 0) {
      return res.status(404).json({ message: 'Election not found' });
    }

    const totalVotesResult = await query('SELECT COUNT(*)::int AS total FROM VOTE WHERE election_id = $1', [election_id]);
    const totalVotes = totalVotesResult.rows[0].total;

    const rows = await query(
      `SELECT c.candidate_id, c.name AS candidate_name, c.photo,
              p.party_name, p.symbol,
              pos.position_name,
              COUNT(v.vote_id)::int AS total_votes
       FROM CANDIDATE c
       LEFT JOIN VOTE v ON c.candidate_id = v.candidate_id
       JOIN PARTY p ON c.party_id = p.party_id
       JOIN POSITION pos ON c.position_id = pos.position_id
       WHERE c.election_id = $1
       GROUP BY c.candidate_id, c.name, c.photo, p.party_name, p.symbol, pos.position_name
       ORDER BY total_votes DESC, c.name ASC`,
      [election_id]
    );

    let rank = 0;
    let prevVotes = null;

    const formatted = rows.rows.map((row, index) => {
      if (prevVotes !== row.total_votes) {
        rank = index + 1;
        prevVotes = row.total_votes;
      }

      const percentage = totalVotes === 0 ? 0 : Number(((row.total_votes / totalVotes) * 100).toFixed(2));

      return {
        ...row,
        rank,
        percentage,
        winner_flag: rank === 1 && row.total_votes > 0,
      };
    });

    return res.json({
      election: electionCheck.rows[0],
      totalVotes,
      results: formatted,
    });
  } catch (error) {
    return next(error);
  }
};
