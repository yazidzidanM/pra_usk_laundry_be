import { RowDataPacket } from "mysql2";
import { TDibayar, Tjenis_kelamin, TJenis_paket, TRole, TStatus } from "../types/type";

export interface ITransaksi extends RowDataPacket{
  id: number;
  id_outlet: number;
  kode_invoice: string;
  id_pesanan: number;
  id_member: number;
  tgl: Date;
  batas_waktu: Date;
  tgl_dibayar: Date;
  biaya_tambahan: string;
  diskon: number;
  pajak: number;
  status: TStatus;
  dibayar: TDibayar;
  id_user: number
}

export interface IMember extends RowDataPacket{
  id: number;
  nama: string;
  alamat: string;
  jenis_kelamin: Tjenis_kelamin;
  tlp: string;
}
export interface IUser extends RowDataPacket{ 
  id: number;
  nama: string;
  username: string;
  password: string;
  id_outlet: number;
  role: TRole;
}

export interface IUsers extends RowDataPacket{ 
  id: number;
  nama: string;
  username: string;
  password: string;
  id_outlet: number;
  role: TRole;
}

export interface IOutlet extends RowDataPacket{
  id: number;
  gambar: string;
  kota: string;
  nama: string;
  alamat: string;
  tlp: string;
}

export interface IPaket extends RowDataPacket{
  id: number;
  id_outlet: number;
  jenis: TJenis_paket;
  nama_paket: string;
  harga: number
}

export interface IDetail_transaksi extends RowDataPacket{
  id: number
  id_transaksi: number;
  id_paket: number;
  qty: number;
  keterangan: string;
}

export interface JwtPayload {
  id: number;
  username: string;
  role: string;
  iat?: number;
  exp?: number; 
}

export interface IPesanan extends RowDataPacket{
  id?:number;
  id_user: number;
  nama: string;
  jenis_kelamin: string;
  alamat: string;
  tlp: string;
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