import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideToast } from '../redux/toastSlice';

export default function Toast() {
  const toast = useSelector((s) => s.toast);
  const dispatch = useDispatch();
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => dispatch(hideToast()), 3000);
    return () => clearTimeout(t);
  }, [toast, dispatch]);
  return toast && <div role="status" className={`toast ${toast.bad ? 'bad' : ''}`}>{toast.text}</div>;
}