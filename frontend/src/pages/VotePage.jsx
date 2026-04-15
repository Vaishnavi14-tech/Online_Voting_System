import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../api/client';

const VotePage = () => {
  const { electionId } = useParams();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ hasVoted: false, vote: null });

  const fetchData = async () => {
    try {
      const [candidatesRes, statusRes] = await Promise.all([
        api.get(`/elections/${electionId}/candidates`),
        api.get(`/vote/status/${electionId}`),
      ]);
      setCandidates(candidatesRes.data);
      setStatus(statusRes.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch election data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [electionId]);

  const handleVote = async (candidate_id) => {
    try {
      setSubmitting(true);
      await api.post('/vote', {
        election_id: Number(electionId),
        candidate_id,
      });
      toast.success('Vote cast successfully');
      await fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to cast vote');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <h2 className="font-heading text-2xl font-bold text-slate-900">Candidate Voting</h2>
      <p className="text-slate-500">Review profiles and cast your vote securely.</p>

      {status.hasVoted && (
        <div className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-700">
          You already voted in this election.
        </div>
      )}

      {loading ? (
        <LoadingSpinner text="Loading candidates" />
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {candidates.map((candidate) => {
            const votedThisCandidate = status.vote?.candidate_id === candidate.candidate_id;
            return (
              <article
                key={candidate.candidate_id}
                className={`rounded-2xl border p-5 shadow-sm transition ${
                  votedThisCandidate ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
                  <img
                    src={candidate.photo || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600'}
                    alt={candidate.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-slate-900">{candidate.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{candidate.bio || 'No bio available'}</p>
                <div className="mt-3 rounded-lg bg-slate-100 p-3 text-sm text-slate-700">
                  <p>
                    <strong>Party:</strong> {candidate.party_name}
                  </p>
                  <p>
                    <strong>Symbol:</strong> {candidate.symbol || 'N/A'}
                  </p>
                  <p>
                    <strong>Position:</strong> {candidate.position_name}
                  </p>
                </div>

                <button
                  disabled={status.hasVoted || submitting}
                  onClick={() => handleVote(candidate.candidate_id)}
                  className={`mt-4 w-full rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    status.hasVoted
                      ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                      : 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white hover:opacity-90'
                  }`}
                >
                  {votedThisCandidate ? 'You already voted' : status.hasVoted ? 'Vote Locked' : 'Vote Now'}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </AppLayout>
  );
};

export default VotePage;
