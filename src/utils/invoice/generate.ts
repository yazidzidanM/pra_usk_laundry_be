import { daftar } from "./list";

const normalizeWord = (text: string) =>
  text.toLowerCase().replace(/ /g, "_");

const getKodeJenis = (jenis: string): string => {
  const key = jenis.toLowerCase() as keyof typeof daftar;
  const kode = daftar[key];

  if (kode) return kode;

  const normalized = normalizeWord(jenis) as keyof typeof daftar;
  return daftar[normalized] ?? "NA";
};

export const generateInvoice = (
  id_outlet: number,
  id_pesanan: number,
  jenis: string,
  id_paket: number,
  id_user: number
): string => {
  const now = new Date();

  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");

  const user = String(id_user).padStart(3, "0");
  const kodeJenis = getKodeJenis(jenis);

  return `INV-${y}${m}${d}-${id_pesanan}-${id_outlet}${id_paket}${kodeJenis}-U${user}`;
};

export const getToday = (): string => {
  const today = new Date().toISOString().split("T")[0] as string
  return today
} 