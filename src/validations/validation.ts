import * as yup from "yup";

export const TransaksiValidateSchema = yup.object({
  id_outlet: yup.number().required(),
  kode_invoice: yup.string().required(),
  id_member: yup.string().required(),
  tgl: yup.date().required(),
  batas_waktu: yup.date().required(),
  tgl_bayar: yup.date().required(),
  biaya_tambahan: yup.number().required(),
  diskon: yup.number().required(),
  pajak: yup.number().required(),
  status: yup.string().required(),
  id_user: yup.number().required(),
});

export const UserValidateSchema = yup.object({
  nama: yup.string().required(),
  username: yup.string().required(),
  password: yup
    .string()
    .required()
    .min(6, "password must be at leats 6 characters")
    .test(
      "at-least-one-uppercase-letter",
      "containts at least one uppercase letter",
      (value) => {
        if (!value) return false;
        const regex = /^(?=.*[A-Z])/;
        return regex.test(value);
      }
    )
    .test(
      "at-least-one-number",
      "containts at least have one number",
      (value) => {
        if (!value) return false;
        const regex = /^(?=.*\d)/;
        return regex.test(value);
      }
    ),
});

export const PesananValidateSchema = yup.object({
  id_user: yup.string().required(),
  nama: yup.string().required(),
  jenis_kelamin: yup.string().required(),
  alamat: yup.string().required(),
  tlp: yup.string().required(),
  id_outlet: yup.number().required(),
  id_paket: yup.number().required(),
  jenis: yup.string().required(),
  nama_paket: yup.string().required(),
  harga: yup.number().required(),
  qty: yup.number().required(),
  harga_total: yup.number().required(),
  keterangan: yup.string().required(),
})

export const OutletValidateSchema = yup.object({
  kota: yup.string().required(),
  nama: yup.string().required(),
  alamat: yup.string().required(),
  tlp: yup.string().required(),
});

export const PaketValidateSchema = yup.object({
  id_outlet: yup.number().required(),
  jenis: yup.string().required(),
  nama_paket: yup.string().required(),
  harga: yup.number().required(),
});

export const DetailTransaksiValidateSchema = yup.object({
  id_transaksi: yup.number().required(),
  id_paket: yup.number().required(),
  qty: yup.number().required(),
  keterangan: yup.string().required(),
});

export const MemberValidateSchema = yup.object({
  nama: yup.string().required(),
  alamat: yup.string().required(),
  jenis_kelamin: yup.string().required(),
  tlp: yup.string().required(),
});
