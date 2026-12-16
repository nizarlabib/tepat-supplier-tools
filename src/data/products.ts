export const formatPrice = (price: number | null): string =>
  price === null ? "Tanya harga" : `Rp ${price.toLocaleString("id-ID")}`;
