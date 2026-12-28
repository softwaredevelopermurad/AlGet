import { useGetMyOrdersQuery } from '../api/shopApi';
import { State, OrderCard } from '../components/ui';

export default function Orders() {
  const { data, error } = useGetMyOrdersQuery();
  if (!data) return <State error={error} />;
  if (!data.length) return <p>Hələ sifarişiniz yoxdur.</p>;
  return <div className="space-y-4">{data.map((o) => <OrderCard key={o._id} order={o} />)}</div>;
}