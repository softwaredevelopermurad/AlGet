import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { shopApi, useLoginMutation, useRegisterMutation } from '../api/shopApi';
import { useAction } from '../hooks/useAction';

export default function AuthPage() {
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const act = useAction();
  const [login, l] = useLoginMutation();
  const [register, r] = useRegisterMutation();
  const [isNew, setNew] = useState(false);
  const busy = l.isLoading || r.isLoading;
  const from = useLocation().state?.from || '/';
  if (user) return <Navigate to={from} replace />;

  const submit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    if (await act((isNew ? register : login)(body))) dispatch(shopApi.util.resetApiState());
  };

  return (
    <form onSubmit={submit} className={`card mx-auto max-w-sm space-y-3`}>
      <h1 className="text-2xl font-bold">{isNew ? 'Qeydiyyat' : 'Daxil ol'}</h1>
      {isNew && <input name="name" placeholder="Ad" required className="input" />}
      <input name="email" type="email" placeholder="Email" required className="input" />
      <input name="password" type="password" placeholder="Parol (ən azı 6 simvol)" minLength={6} required className="input" />
      <button disabled={busy} className={`btn w-full`}>{isNew ? 'Hesab yarat' : 'Daxil ol'}</button>
      <button type="button" onClick={() => setNew(!isNew)} className="text-sm text-brand underline">
        {isNew ? 'Hesabım var' : 'Hesabım yoxdur'}
      </button>
    </form>
  );
}