import { useDispatch } from 'react-redux';
import { showToast } from '../redux/toastSlice';
import { errorText } from '../utils/format';

// Mutasiyanın nəticəsini bildiriş kimi göstərir
export function useAction() {
  const dispatch = useDispatch();
  return async (request, ok) => {
    try {
      await request.unwrap();
      if (ok) dispatch(showToast({ text: ok }));
      return true;
    } catch (e) {
      dispatch(showToast({ text: errorText(e), bad: true }));
      return false;
    }
  };
}