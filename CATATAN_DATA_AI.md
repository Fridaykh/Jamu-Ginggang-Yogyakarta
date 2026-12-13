# Catatan Katalog dan AI Mbok Jamu

## Isi katalog
- Katalog berisi 27 item: 6 menu awal dipertahankan dan 21 item/varian baru ditambahkan dari foto produk yang tersedia.
- Foto JPG produk dipakai jika tersedia. Foto warung `warung_1950.jpeg` dan logo tidak dimasukkan sebagai produk.
- Harga menu awal dipertahankan. Harga item/varian baru adalah estimasi untuk kebutuhan proyek dan harus dikonfirmasi kepada Jamu Ginggang sebelum dipakai untuk transaksi nyata.
- Menu baru yang komposisinya belum diketahui tetap ditampilkan, tetapi tidak boleh direkomendasikan AI untuk keluhan tertentu sampai bahan dan aturan konsumsinya dikonfirmasi oleh peracik.

## Aturan rekomendasi AI
- AI hanya boleh merekomendasikan item dengan `recommendationProfile.eligible: true` dan keluhan yang cocok dengan `recommendationProfile.symptoms`.
- Produk yang belum terverifikasi komposisinya diberi `eligible: false` atau `dataStatus: "perlu_konfirmasi"`.
- AI tidak boleh mendiagnosis atau menyatakan jamu menyembuhkan penyakit.
- Jika tidak ada produk yang cocok (misalnya pusing atau batuk yang membutuhkan informasi lebih spesifik), AI harus menyampaikan bahwa belum ada rekomendasi yang cukup terverifikasi, bukan memaksakan Kunyit Asam.
- Tanda bahaya seperti sesak napas, nyeri dada, pingsan, kejang, sakit kepala mendadak sangat berat, demam tinggi, atau perdarahan banyak harus diarahkan ke tenaga kesehatan.

## Dasar referensi publik
Referensi berikut dipakai untuk konteks umum jenis jamu dan penggunaan tradisional, bukan untuk mengklaim bahwa resep Jamu Ginggang sama persis dengan resep dalam sumber:
1. Pemerintah Kota Yogyakarta, “Segelas Jamu Ginggang Untuk Jaga Kebugaran” (15 Januari 2022), menyebut sejumlah produk Jamu Ginggang seperti beras kencur, kunyit asem, parem, pahitan, sehat laki-laki, galian singset, dan jamu terlambat bulan: https://warta.jogjakota.go.id/detail/index/18877
2. Buku “Jamu Gendong: Solusi Sehat Tanpa Obat” (Kemendikdasmen), menjelaskan ragam jamu gendong dan bahwa komposisi/penggunaan tradisional tiap jenis berbeda: https://bahasa-dev.kemendikdasmen.go.id/resource/doc/files/Jamu_Gendong_Solusi_Sehat_Tanpa_Obat_Sukini__FINAL.pdf
3. Repository Universitas Gadjah Mada, kajian keanekaragaman bahan baku jamu gendong di Yogyakarta: https://etd.repository.ugm.ac.id/penelitian/detail/108316
4. Kajian etnobotani jamu tradisional yang merangkum bahan umum beras kencur, kunyit asam, cabe puyang, pahitan, dan uyup-uyup: https://repository.radenintan.ac.id/38973/1/WIDIA%20CITRA%20DEVI%201811060256%20COVER-%20BAB%20II%2BDAPUS%2B%20LAMPIRAN.pdf
5. Sido Muncul, halaman produk Galian Singset, dipakai hanya sebagai contoh bahwa produk bernama sama dari produsen lain memiliki formula dan peringatan spesifik; formulanya tidak disalin ke Jamu Ginggang: https://www.sidomuncul.co.id/id/product/jamu_galian_singset.html

## Penting sebelum dipakai secara nyata
Mohon cocokkan bahan, cara penyajian, peringatan, harga, dan status ketersediaan dengan pengelola/peracik Jamu Ginggang. Informasi tradisional bukan bukti bahwa produk aman atau efektif untuk setiap orang.
