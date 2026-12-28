import { useState } from 'react';
import { useGetProductsQuery, useSaveProductMutation, useDeleteProductMutation, useGetCategoriesQuery, useAddCategoryMutation, useDeleteCategoryMutation, useGetAllOrdersQuery, useSetOrderStatusMutation } from '../api/shopApi';
import { useAction } from '../hooks/useAction';
import { State, Pager, OrderCard } from '../components/ui';
import { money, STATUS } from '../utils/format';

function Products() {
  const act = useAction();
  const [saveProduct] = useSaveProductMutation();
  const [deleteProduct] = useDeleteProductMutation();
  const [page, setPage] = useState(1);
  const [edit, setEdit] = useState(null);
  const { data: cats = [] } = useGetCategoriesQuery();
  const { data, error } = useGetProductsQuery(`page=${page}`);

  const save = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = new FormData(form);
    if (!body.get('image').size) body.delete('image');
    if (await act(saveProduct({ id: edit?._id, body }), 'Yadda saxlanıldı')) { form.reset(); setEdit(null); }
  };
  const remove = (p) => confirm(`"${p.name}" silinsin?`) &&
    act(deleteProduct(p._id), 'Silindi');

  return (
    <div className="grid items-start gap-6 md:grid-cols-[1fr_2fr]">
      <form key={`${edit?._id}-${cats.length}`} onSubmit={save} className={`card space-y-3`}>
        <h2 className="font-bold">{edit ? 'Məhsulu dəyiş' : 'Yeni məhsul'}</h2>
        <input name="name" placeholder="Ad" required defaultValue={edit?.name} className="input" />
        <textarea name="description" placeholder="Təsvir" defaultValue={edit?.description} className="input" />
        <input name="price" type="number" min="0" step="0.01" placeholder="Qiymət" required defaultValue={edit?.price} className="input" />
        <input name="stock" type="number" min="0" placeholder="Stok" required defaultValue={edit?.stock} className="input" />
        <select name="category" required defaultValue={edit?.category?._id || ''} className="input">
          <option value="">Kateqoriya seçin</option>
          {cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input name="image" type="file" accept="image/jpeg,image/png,image/webp" className="w-full text-sm" />
        <button className="btn">Yadda saxla</button>
        {edit && <button type="button" onClick={() => setEdit(null)} className="ml-3">Ləğv et</button>}
      </form>
      {!data ? <State error={error} /> : <div>
        {data.products.map((p) => (
          <div key={p._id} className={`card mb-2 flex flex-wrap gap-3`}>
            <span className="mr-auto">{p.name}, {money(p.price)}, stok {p.stock}</span>
            <button onClick={() => setEdit(p)} className="text-brand">Dəyiş</button>
            <button onClick={() => remove(p)} className="text-red-600">Sil</button>
          </div>
        ))}
        <Pager page={data.page} pages={data.pages} go={setPage} />
      </div>}
    </div>
  );
}

function Categories() {
  const act = useAction();
  const [addCategory] = useAddCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const { data, error } = useGetCategoriesQuery();
  const add = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (await act(addCategory({ name: new FormData(form).get('name') }), 'Əlavə olundu')) form.reset();
  };
  if (!data) return <State error={error} />;
  return (
    <div className="max-w-md space-y-2">
      <form onSubmit={add} className="flex gap-2">
        <input name="name" required placeholder="Kateqoriya adı" className="input" />
        <button className="btn">Əlavə et</button>
      </form>
      {data.map((c) => (
        <div key={c._id} className={`card flex justify-between`}>
          {c.name}
          <button className="text-red-600" onClick={() => confirm(`"${c.name}" silinsin?`) &&
            act(deleteCategory(c._id), 'Silindi')}>Sil</button>
        </div>
      ))}
    </div>
  );
}

function AllOrders() {
  const act = useAction();
  const [setStatus] = useSetOrderStatusMutation();
  const { data, error } = useGetAllOrdersQuery();
  if (!data) return <State error={error} />;
  const change = (id, status) => {
    if (status === 'cancelled' && !confirm('Sifariş ləğv edilsin? Bu geri qaytarılmır.')) return;
    act(setStatus({ id, status }), 'Status dəyişdi');
  };
  return <div className="space-y-4">{data.map((o) => (
    <OrderCard key={o._id} order={o}>
      <select aria-label="Status" value={o.status} disabled={o.status === 'cancelled'} onChange={(e) => change(o._id, e.target.value)} className={`input !w-auto`}>
        {Object.entries(STATUS).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </OrderCard>
  ))}</div>;
}

const tabs = { 'Məhsullar': Products, 'Kateqoriyalar': Categories, 'Sifarişlər': AllOrders };

export default function Admin() {
  const [tab, setTab] = useState('Məhsullar');
  const Tab = tabs[tab];
  return <>
    <div className="mb-6 flex gap-2">
      {Object.keys(tabs).map((t) => (
        <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 ${t === tab ? 'bg-ink text-white' : 'bg-white'}`}>{t}</button>
      ))}
    </div>
    <Tab />
  </>;
}