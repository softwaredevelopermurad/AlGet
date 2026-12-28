import { money, STATUS, errorText } from '../utils/format';

export const State = ({ error }) => (
  <p className={`py-16 text-center ${error ? 'text-red-600' : 'text-slate-500'}`}>{error ? errorText(error) : 'Yüklənir…'}</p>
);

export const Picture = ({ src, alt, className = '' }) =>
  src ? <img src={src} alt={alt} className={`object-cover ${className}`} />
      : <div className={`grid place-items-center bg-slate-200 text-slate-500 ${className}`}>Şəkil yoxdur</div>;

export const Pager = ({ page, pages, go }) => pages > 1 && (
  <div className="mt-8 flex justify-center gap-2">
    {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
      <button key={n} onClick={() => go(n)}
        className={`size-9 rounded-lg ${n === page ? 'bg-ink text-white' : 'bg-white'}`}>{n}</button>
    ))}
  </div>
);

export const OrderCard = ({ order, children }) => (
  <article className="card">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <b>{new Date(order.createdAt).toLocaleString('az-AZ')}</b>
      {children || <span className="rounded-full bg-sun/40 px-3 py-1 text-sm">{STATUS[order.status]}</span>}
    </div>
    {order.user && typeof order.user === 'object' && <p className="text-sm">{order.user.name}, {order.user.email}</p>}
    <ul className="my-3 text-sm text-slate-600">
      {order.items.map((i, k) => <li key={k}>{i.name} × {i.quantity} ({money(i.price)})</li>)}
    </ul>
    <p className="text-sm">Ünvan: {order.address}</p>
    <p className="mt-1 text-lg font-bold">{money(order.total)}</p>
  </article>
);