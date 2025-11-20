export const roles = {
  admin: ["customer","outlet", "paket", "users", "transaksi", "laporan"],
  kasir: ["customer", "transaksi", "laporan"],
  owner: ["laporan"],
} as const;

export type role = keyof typeof roles;
export type Permissions = (typeof roles)[role][number];