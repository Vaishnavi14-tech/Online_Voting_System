import { useState } from 'react';
import toast from 'react-hot-toast';
import AppLayout from '../components/AppLayout';
import api from '../api/client';

const AdminPanel = () => {
  const [forms, setForms] = useState({
    election: { election_name: '', description: '', start_date: '', end_date: '', status: 'upcoming' },
    party: { party_name: '', symbol: '', description: '' },
    position: { position_name: '', description: '' },
    candidate: { name: '', bio: '', photo: '', election_id: '', party_id: '', position_id: '' },
  });
  const [loading, setLoading] = useState(false);

  const update = (section, key, value) => {
    setForms((prev) => ({ ...prev, [section]: { ...prev[section], [key]: value } }));
  };

  const submit = async (endpoint, payload, successMessage) => {
    try {
      setLoading(true);
      await api.post(endpoint, payload);
      toast.success(successMessage);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Admin action failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <h2 className="font-heading text-2xl font-bold text-slate-900">Admin Panel</h2>
      <p className="text-slate-500">Create election entities and manage candidate setup.</p>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <form
          className="card"
          onSubmit={(e) => {
            e.preventDefault();
            submit('/admin/elections', forms.election, 'Election created');
          }}
        >
          <h3 className="card-title">Create Election</h3>
          <input className="input" placeholder="Election Name" required value={forms.election.election_name} onChange={(e) => update('election', 'election_name', e.target.value)} />
          <textarea className="input" placeholder="Description" value={forms.election.description} onChange={(e) => update('election', 'description', e.target.value)} />
          <input className="input" type="datetime-local" required value={forms.election.start_date} onChange={(e) => update('election', 'start_date', e.target.value)} />
          <input className="input" type="datetime-local" required value={forms.election.end_date} onChange={(e) => update('election', 'end_date', e.target.value)} />
          <select className="input" value={forms.election.status} onChange={(e) => update('election', 'status', e.target.value)}>
            <option value="upcoming">Upcoming</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
          <button disabled={loading} className="btn-primary">Create Election</button>
        </form>

        <form
          className="card"
          onSubmit={(e) => {
            e.preventDefault();
            submit('/admin/parties', forms.party, 'Party added');
          }}
        >
          <h3 className="card-title">Add Party</h3>
          <input className="input" placeholder="Party Name" required value={forms.party.party_name} onChange={(e) => update('party', 'party_name', e.target.value)} />
          <input className="input" placeholder="Party Symbol" value={forms.party.symbol} onChange={(e) => update('party', 'symbol', e.target.value)} />
          <textarea className="input" placeholder="Description" value={forms.party.description} onChange={(e) => update('party', 'description', e.target.value)} />
          <button disabled={loading} className="btn-primary">Add Party</button>
        </form>

        <form
          className="card"
          onSubmit={(e) => {
            e.preventDefault();
            submit('/admin/positions', forms.position, 'Position added');
          }}
        >
          <h3 className="card-title">Add Position</h3>
          <input className="input" placeholder="Position Name" required value={forms.position.position_name} onChange={(e) => update('position', 'position_name', e.target.value)} />
          <textarea className="input" placeholder="Description" value={forms.position.description} onChange={(e) => update('position', 'description', e.target.value)} />
          <button disabled={loading} className="btn-primary">Add Position</button>
        </form>

        <form
          className="card"
          onSubmit={(e) => {
            e.preventDefault();
            submit('/admin/candidates', {
              ...forms.candidate,
              election_id: Number(forms.candidate.election_id),
              party_id: Number(forms.candidate.party_id),
              position_id: Number(forms.candidate.position_id),
            }, 'Candidate added');
          }}
        >
          <h3 className="card-title">Add Candidate</h3>
          <input className="input" placeholder="Candidate Name" required value={forms.candidate.name} onChange={(e) => update('candidate', 'name', e.target.value)} />
          <textarea className="input" placeholder="Bio" value={forms.candidate.bio} onChange={(e) => update('candidate', 'bio', e.target.value)} />
          <input className="input" placeholder="Photo URL" value={forms.candidate.photo} onChange={(e) => update('candidate', 'photo', e.target.value)} />
          <input className="input" type="number" min="1" placeholder="Election ID" required value={forms.candidate.election_id} onChange={(e) => update('candidate', 'election_id', e.target.value)} />
          <input className="input" type="number" min="1" placeholder="Party ID" required value={forms.candidate.party_id} onChange={(e) => update('candidate', 'party_id', e.target.value)} />
          <input className="input" type="number" min="1" placeholder="Position ID" required value={forms.candidate.position_id} onChange={(e) => update('candidate', 'position_id', e.target.value)} />
          <button disabled={loading} className="btn-primary">Add Candidate</button>
        </form>
      </div>
    </AppLayout>
  );
};

export default AdminPanel;
