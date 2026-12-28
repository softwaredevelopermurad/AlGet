import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetProductQuery, useSetCartItemMutation } from '../api/shopApi';
import { useAction } from '../hooks/useAction';
import { State, Picture } from '../components/ui';
import { money } from '../utils/format';

export default function ProductPage() {
  const { id } = useParams();
  const user = useSelector((s) => s.auth.user);
  const act = useAction();
  const [setItem] = useSetCartItemMutation();
  const navigate = useNavigate();
  const { currentData: p, error } = useGetProductQuery(id);
  const [qty, setQty] = useState(1);
  if (!p) return <State error={error} />;

  const add = () => user
    ? act(setItem({ productId: id, quantity: qty }), `Səbətdə: ${qty} ədəd`)
    : navigate('/login', { state: { from: `/products/${id}` } });

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Picture src={p.image} alt={p.name} className="aspect-square w-full rounded-xl" />
      <div>
        <h1 className="text-3xl font-extrabold">{p.name}</h1>
        <p className="text-slate-500">{p.category?.name}</p>
        <p className="my-4 text-3xl font-bold">{money(p.price)}</p>
        <p className="mb-6 whitespace-pre-line">{p.description}</p>
        {p.stock > 0 ? <>
          <p className="mb-2 text-sm">Stokda {p.stock} ədəd</p>
          <div className="flex gap-3">
            <input type="number" aria-label="Say" min="1" max={p.stock} value={qty} onChange={(e) => setQty(Number(e.target.value))} className={`input !w-24`} />
            <button onClick={add} className="btn">Səbətə at</button>
          </div>
        </> : <p className="text-red-600">Stokda yoxdur</p>}
      </div>
    </div>
  );
}