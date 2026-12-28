import { Link, useSearchParams } from 'react-router-dom';
import { useGetCategoriesQuery, useGetProductsQuery } from '../api/shopApi';
import { State, Picture, Pager } from '../components/ui';
import { money } from '../utils/format';

export default function Home() {
  const [params, setParams] = useSearchParams();
  const { data: cats = [] } = useGetCategoriesQuery();
  const { currentData: data, error } = useGetProductsQuery(String(params));

  const submit = (e) => {
    e.preventDefault();
    setParams([...new FormData(e.target)].filter(([, v]) => v));
  };

  return <>
    <form key={`${params}-${cats.length}`} onSubmit={submit} className="mb-8 grid gap-3 sm:grid-cols-[2fr_1fr_7rem_7rem_auto]">
      <input name="search" placeholder="Məhsul axtar" defaultValue={params.get('search') || ''} className="input" />
      <select name="category" defaultValue={params.get('category') || ''} className="input">
        <option value="">Bütün kateqoriyalar</option>
        {cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      {['minPrice', 'maxPrice'].map((n) => (
        <input key={n} name={n} type="number" min="0" step="0.01" placeholder={n === 'minPrice' ? 'Min ₼' : 'Maks ₼'} defaultValue={params.get(n) || ''} className="input" />
      ))}
      <button className="btn">Axtar</button>
    </form>
    {!data ? <State error={error} /> : data.count === 0 ? <p>Heç nə tapılmadı. Filtrləri dəyişin.</p> : <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {data.products.map((p) => (
          <Link key={p._id} to={`/products/${p._id}`} className={`card hover:ring-brand`}>
            <Picture src={p.image} alt={p.name} className="mb-3 aspect-square w-full rounded-lg" />
            <p className="font-medium">{p.name}</p>
            <p className="text-sm text-slate-500">{p.category?.name}</p>
            <p className="mt-2 text-xl font-extrabold">{money(p.price)}</p>
          </Link>
        ))}
      </div>
      <Pager page={data.page} pages={data.pages} go={(n) => setParams({ ...Object.fromEntries(params), page: n })} />
    </>}
  </>;
}