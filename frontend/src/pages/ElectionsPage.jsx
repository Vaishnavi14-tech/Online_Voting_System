import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import AppLayout from '../components/AppLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../api/client';

const statusStyles = {
  active: 'bg-emerald-100 text-emerald-700',
  upcoming: 'bg-amber-100 text-amber-700',
  completed: 'bg-slate-200 text-slate-600',
};

const ElectionsPage = () => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchElections = async () => {
      try {
        const { data } = await api.get('/elections');
        setElections(data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load elections');
      } finally {
        setLoading(false);
      }
    };

    fetchElections();
  }, []);

  return (
    <AppLayout>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <h2 className="font-heading text-2xl font-bold text-slate-900">Elections</h2>
          <p className="text-slate-500">Pick an election to view candidates and vote.</p>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner text="Fetching elections" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {elections.map((election) => (
            <article key={election.election_id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-lg font-semibold text-slate-900">{election.election_name}</h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[election.status] || statusStyles.upcoming}`}
                >
                  {election.status}
                </span>
              </div>
              <p className="mt-3 line-clamp-3 text-sm text-slate-600">{election.description}</p>
              <p className="mt-3 text-xs text-slate-500">
                {new Date(election.start_date).toLocaleDateString()} to {new Date(election.end_date).toLocaleDateString()}
              </p>
              <Link to={`/elections/${election.election_id}`} className="btn-primary mt-4 inline-block text-center">
                View Candidates
              </Link>
            </article>
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default ElectionsPage;
