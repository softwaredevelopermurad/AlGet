import { Link, useNavigate } from 'react-router-dom';
import { useGetCartQuery, useSetCartItemMutation, useRemoveCartItemMutation, useCreateOrderMutation } from '../api/shopApi';
import { useAction } from '../hooks/useAction';
import { State, Picture } from '../components/ui';
import { money } from '../utils/format';

export default function Cart() {
  const act = useAction();
  const navigate = useNavigate();
  const { data, error } = useGetCartQuery();
  const [setItem, s] = useSetCartItemMutation();
  const [removeItem, r] = useRemoveCartItemMutation();
  const [createOrder, o] = useCreateOrderMutation();
  const busy = s.isLoading || r.isLoading || o.isLoading;
  if (!data) return <State error={error} />;

  const items = data.items.filter((i) => i.product); // silinmiş məhsullar gizlədilir
  if (!items.length) return <p>Səbət boşdur. <Link to="/" className="text-brand underline">Məhsullara bax</Link></p>;
  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const setQty = (productId, quantity) => act(setItem({ productId, quantity }));
  const remove = (id) => act(removeItem(id));
  const order = async (e) => {
    e.preventDefault();
    const address = new FormData(e.target).get('address').trim();
    if (address && (await act(createOrder({ address })))) navigate('/orders');
  };

  return (
    <div className="grid items-start gap-6 md:grid-cols-[2fr_1fr]">
      <ul className="space-y-3">
        {items.map(({ product: p, quantity }) => (
          <li key={p._id} className={`card flex flex-wrap items-center gap-4`}>
            <Picture src={p.image} alt={p.name} className="size-20 rounded-lg text-xs" />
            <div className="mr-auto"><p className="font-medium">{p.name}</p><p>{money(p.price)}</p></div>
            <button disabled={busy || quantity <= 1} onClick={() => setQty(p._id, quantity - 1)} className="btn" aria-label="Azalt">−</button>
            <b>{quantity}</b>
            <button disabled={busy || quantity >= p.stock} onClick={() => setQty(p._id, quantity + 1)} className="btn" aria-label="Artır">+</button>
            <button disabled={busy} onClick={() => remove(p._id)} className="text-red-600">Sil</button>
          </li>
        ))}
      </ul>
      <form onSubmit={order} className={`card space-y-3`}>
        <p className="text-2xl font-extrabold">Cəmi: {money(total)}</p>
        <textarea name="address" required rows="3" placeholder="Çatdırılma ünvanı" className="input" />
        <button disabled={busy} className={`btn w-full`}>Sifariş ver</button>
      </form>
    </div>
  );
}