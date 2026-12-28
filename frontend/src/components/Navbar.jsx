import { Link, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { shopApi, useLogoutMutation } from '../api/shopApi';
import { useAction } from '../hooks/useAction';

export default function Navbar() {
  const user = useSelector((s) => s.auth.user);
  const [logout] = useLogoutMutation();
  const dispatch = useDispatch();
  const act = useAction();
  const link = ({ isActive }) => (isActive ? 'text-sun' : 'hover:text-sun');
  const exit = async () => { if (await act(logout())) dispatch(shopApi.util.resetApiState()); };

  return (
    <header className="bg-ink text-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
        <Link to="/" className="mr-auto text-2xl font-extrabold">Mağaza</Link>
        {user ? <>
          <NavLink to="/cart" className={link}>Səbət</NavLink>
          <NavLink to="/orders" className={link}>Sifarişlərim</NavLink>
          {user.role === 'admin' && <NavLink to="/admin" className={link}>Admin</NavLink>}
          <button onClick={exit} className="hover:text-sun">Çıxış ({user.name})</button>
        </> : <NavLink to="/login" className={link}>Daxil ol</NavLink>}
      </nav>
    </header>
  );
}