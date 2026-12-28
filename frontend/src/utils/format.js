export const money = (n) => `${Number(n).toFixed(2)} ₼`;
export const STATUS = { pending: 'Gözləyir', shipped: 'Göndərilib', delivered: 'Çatdırılıb', cancelled: 'Ləğv edilib' };
export const errorText = (e) =>
  e?.data?.message || (e?.originalStatus === 429 ? 'Çox cəhd etdiniz, 15 dəqiqə sonra yoxlayın' : 'Server cavab vermir');