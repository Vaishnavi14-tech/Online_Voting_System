import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import AppLayout from '../components/AppLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../api/client';

const ResultsPage = () => {
  const [elections, setElections] = useState([]);
  const [selectedElection, setSelectedElection] = useState('');
  const [resultData, setResultData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resultLoading, setResultLoading] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const { data } = await api.get('/elections');
        setElections(data);
        if (data.length > 0) {
          setSelectedElection(String(data[0].election_id));
        }
      } catch (error) {
        toast.error('Failed to fetch elections');
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  useEffect(() => {
    const loadResults = async () => {
      if (!selectedElection) return;
      try {
        setResultLoading(true);
        const { data } = await api.get(`/results/${selectedElection}`);
        setResultData(data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to fetch results');
      } finally {
        setResultLoading(false);
      }
    };

    loadResults();
  }, [selectedElection]);

  return (
    <AppLayout>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-bold text-slate-900">Results</h2>
        <select
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm"
          value={selectedElection}
          onChange={(e) => setSelectedElection(e.target.value)}
        >
          {elections.map((election) => (
            <option key={election.election_id} value={election.election_id}>
              {election.election_name}
            </option>
          ))}
        </select>
      </div>

      {loading || resultLoading ? (
        <LoadingSpinner text="Loading results" />
      ) : resultData ? (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-heading text-lg font-semibold text-slate-900">Vote Distribution</h3>
            <div className="mt-4 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={resultData.results}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="candidate_name" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="total_votes" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {resultData.results.map((row) => (
              <article
                key={row.candidate_id}
                className={`rounded-2xl border p-5 shadow-sm ${
                  row.winner_flag ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-white'
                }`}
              >
                {row.winner_flag && (
                  <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white">Winner</span>
                )}
                <h4 className="mt-3 font-heading text-lg font-semibold text-slate-900">{row.candidate_name}</h4>
                <p className="text-sm text-slate-600">{row.party_name}</p>
                <div className="mt-4 space-y-1 text-sm text-slate-700">
                  <p>Total votes: {row.total_votes}</p>
                  <p>Rank: {row.rank}</p>
                  <p>Percentage: {row.percentage}%</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </AppLayout>
  );
};

export default ResultsPage;
