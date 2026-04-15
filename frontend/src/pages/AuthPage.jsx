import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

const initialRegister = {
  name: '',
  email: '',
  password: '',
  address: '',
  age: 18,
  constituency_id: 1,
};

const initialLogin = {
  role: 'voter',
  email: '',
  username: '',
  password: '',
};

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [registerForm, setRegisterForm] = useState(initialRegister);
  const [loginForm, setLoginForm] = useState(initialLogin);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await api.post('/auth/register', registerForm);
      login({ token: data.token, user: data.user });
      toast.success('Registered successfully');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        role: loginForm.role,
        password: loginForm.password,
        ...(loginForm.role === 'admin' ? { username: loginForm.username } : { email: loginForm.email }),
      };
      const { data } = await api.post('/auth/login', payload);
      login({ token: data.token, user: data.user });
      toast.success('Welcome back');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 p-6">
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl" />

      <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-700 bg-slate-900/85 shadow-2xl backdrop-blur animate-rise">
        <div className="grid md:grid-cols-2">
          <section className="bg-gradient-to-br from-emerald-500 to-cyan-500 p-8 text-white">
            <h1 className="font-heading text-4xl font-bold">Secure Digital Ballot</h1>
            <p className="mt-4 text-sm leading-relaxed text-white/90">
              Participate in transparent elections with one-click voting, live trends, and verified outcomes.
            </p>
            <div className="mt-8 rounded-2xl border border-white/40 bg-white/20 p-4 text-sm">
              One voter, one vote, one trusted result.
            </div>
          </section>

          <section className="p-8 text-slate-100">
            <div className="mb-6 flex rounded-xl bg-slate-800 p-1 text-sm">
              <button
                onClick={() => setActiveTab('login')}
                className={`w-1/2 rounded-lg px-3 py-2 ${activeTab === 'login' ? 'bg-emerald-500 text-white' : 'text-slate-300'}`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`w-1/2 rounded-lg px-3 py-2 ${activeTab === 'register' ? 'bg-emerald-500 text-white' : 'text-slate-300'}`}
              >
                Register
              </button>
            </div>

            {activeTab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <select
                  className="input"
                  value={loginForm.role}
                  onChange={(e) => setLoginForm((p) => ({ ...p, role: e.target.value }))}
                >
                  <option value="voter">Voter</option>
                  <option value="admin">Admin</option>
                </select>

                <p className="text-xs text-slate-400">
                  {loginForm.role === 'admin'
                    ? 'Admin login uses username (default: admin) and password.'
                    : 'Voter login uses registered email and password. New voter? Register first.'}
                </p>

                {loginForm.role === 'voter' ? (
                  <input
                    className="input"
                    placeholder="Voter Email"
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                    required
                  />
                ) : (
                  <input
                    className="input"
                    placeholder="Admin Username"
                    value={loginForm.username}
                    onChange={(e) => setLoginForm((p) => ({ ...p, username: e.target.value }))}
                    required
                  />
                )}

                <input
                  className="input"
                  placeholder="Password"
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
                  required
                />

                <button disabled={loading} className="btn-primary w-full">
                  {loading ? 'Please wait...' : 'Login'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  className="input sm:col-span-2"
                  placeholder="Full Name"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm((p) => ({ ...p, name: e.target.value }))}
                  required
                />
                <input
                  className="input sm:col-span-2"
                  placeholder="Email"
                  type="email"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm((p) => ({ ...p, email: e.target.value }))}
                  required
                />
                <input
                  className="input"
                  placeholder="Age"
                  type="number"
                  min="18"
                  value={registerForm.age}
                  onChange={(e) => setRegisterForm((p) => ({ ...p, age: Number(e.target.value) }))}
                  required
                />
                <input
                  className="input"
                  placeholder="Constituency ID"
                  type="number"
                  min="1"
                  value={registerForm.constituency_id}
                  onChange={(e) => setRegisterForm((p) => ({ ...p, constituency_id: Number(e.target.value) }))}
                  required
                />
                <input
                  className="input sm:col-span-2"
                  placeholder="Address"
                  value={registerForm.address}
                  onChange={(e) => setRegisterForm((p) => ({ ...p, address: e.target.value }))}
                />
                <input
                  className="input sm:col-span-2"
                  placeholder="Password"
                  type="password"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm((p) => ({ ...p, password: e.target.value }))}
                  required
                />
                <button disabled={loading} className="btn-primary sm:col-span-2">
                  {loading ? 'Please wait...' : 'Create Account'}
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
