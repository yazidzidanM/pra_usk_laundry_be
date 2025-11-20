export type Tjenis_kelamin = "L" | "P";
export type TRole = "admin" | "kasir" | "owner" | "user";
export type TJenis_paket = "kiloan" | "selimut" | "bed_cover" | "kaos" | "lain";
export type TStatus = "baru" | "proses" | "Selesai" | "diambil";
export type TDibayar = "dibayar" | "belum_dibayar" 
export type TPStatus = "waiting" | "diterima" | "ditolak" | "selesai"


export type TUser = {
  nama: string;
  username: string;
  password: string;
  id_outlet?: number;
  role?: TRole;
}

export type TUsers = {
  nama: string;
  username: string;
  password: string;
  id_outlet: number;
  role: TRole | string;
}

export type TLogin = {
  username: string;
  password: string;
}

export type TTransaksi = {
  id_outlet?: number;
  kode_invoice: string;
  id_member: number;
  tgl: string | null;
  batas_waktu: string | null;
  tgl_bayar: string | null;
  biaya_tambahan: number;
  diskon: number;
  pajak: number;
  status: TStatus;
  dibayar: TDibayar;
  id_user: number;
  id_pesanan: number;
}

export type TDetail_transaksi = {
  id_transaksi: number;
  id_paket: number;
  qty: number;
  keterangan: string;
}

export type TMember = {
  nama: string;
  alamat: string;
  jenis_kelamin: Tjenis_kelamin;
  tlp: string;
}

export type TPaket = {
  id_outlet: number;
  jenis: TJenis_paket;
  nama_paket: string;
  harga: number;
}

export type TOutlet = {
  id?: number;
  gambar: string;
  kota: string;
  nama: string;
  alamat: string;
  tlp: string;
}

export type TPesanan = {
  id?:number;
  id_user: number;
  nama: string;
  jenis_kelamin: string;
  alamat: string;
  tlp,
  id_outlet: number;
  id_paket: number;
  jenis: string;
  nama_paket: string;
  harga: number;
  qty: number;
  harga_total: number;
  status: string;
  keterangan: string;
}