# Sheet Soal Assessment Intern — VektorOps (SvelteKit & Git)

Dokumen ini berisi daftar tugas pengerjaan studi kasus **VektorOps**. Baca instruksi dengan teliti, kerjakan berurutan, dan pastikan setiap soal memenuhi **Outcome** yang diharapkan.

---

## Aturan Pengerjaan & Git (Wajib)

1. Setiap soal **wajib** dikerjakan pada branch Git terpisah yang dibuat dari `main` dengan penamaan persis:
   - `soal-1`
   - `soal-2`
   - `soal-3`
   - `soal-4`
   - `soal-5`
   - `soal-6`
2. Jangan menggabungkan pengerjaan beberapa soal ke dalam satu branch. Gunakan commit message yang jelas dan terstruktur per perubahan.
3. Pastikan aplikasi tetap berjalan normal, lulus pengecekan tipe/lint, dan berhasil di-build di setiap branch sebelum membuka Pull Request ke `main`.
4. Seluruh pengerjaan masih berada pada tahap **pra-integrasi API** (menggunakan data lokal).

---

## Soal 1 — Menampilkan Data Dashboard dari JSON
- **Branch:** `soal-1`
- **Tugas:**
  - Saat ini halaman Dashboard utama belum menampilkan statistik, grafik throughput, kapasitas squad, maupun daftar layanan.
  - Hubungkan dataset statistik JSON lokal agar seluruh data pada halaman Dashboard utama tampil dan dapat difilter/diurutkan secara reaktif.
- **Clue:** Dataset statistik tersedia di `src/lib/data/dashboard.json`, sedangkan state reaktif Dashboard dikelola di `src/lib/stores/operations.svelte.ts`.
- **Outcome:**
  - Keempat kartu statistik KPI, grafik deployment throughput, ringkasan kapasitas tim, serta tabel layanan pada Dashboard tampil penuh dan akurat berdasarkan data JSON.
  - Fitur pencarian, filter status, perubahan rentang waktu (`7d` / `14d` / `30d`), dan inspeksi detail layanan berfungsi normal.

---

## Soal 2 — Menghubungkan Route & Navigasi
- **Branch:** `soal-2`
- **Tugas:**
  - Temukan halaman-halaman yang sudah ada di proyek namun belum terhubung ke menu navigasi maupun tombol pintasan pada Dashboard.
  - Hubungkan tautan navigasi tersebut menggunakan sistem routing SvelteKit agar berpindah halaman tanpa reload penuh, pastikan state menu aktif mengikuti halaman yang dibuka, dan hilangkan notifikasi penghalang sementara.
- **Clue:** Halaman starter (`/analytics` dan `/team`) sudah berada di dalam `src/routes/`; periksa tautan navigasi pada `src/lib/components/Sidebar.svelte` dan `src/routes/+page.svelte`.
- **Outcome:**
  - Menu navigasi *Analytics* dan *Team* (serta tombol pintasan terkait di Dashboard) mengarah ke masing-masing halaman tujuan tanpa error maupun notifikasi penghalang.
  - Indikator menu aktif pada sidebar otomatis berpindah sesuai halaman yang sedang diakses.

---

## Soal 3 — Mengubah Warna Melalui Variabel CSS
- **Branch:** `soal-3`
- **Tugas:**
  - Ubah palet warna aplikasi menjadi tema baru pilihan Anda (misalnya tema terang/*light mode* atau tema korporat dengan warna aksen berbeda) dengan tetap menjaga kontras teks yang nyaman dibaca.
  - Lakukan seluruh perubahan warna hanya melalui variabel terpusat di stylesheet global, tanpa menulis kode warna langsung di dalam file komponen.
- **Clue:** Seluruh variabel warna dan pemetaan tema terpusat di `:root` pada file `src/app.css`.
- **Outcome:**
  - Tampilan seluruh halaman dan komponen (latar belakang, kartu, teks, tombol aksi, menu aktif, status indikator, dan grafik) berubah seragam mengikuti tema baru hanya dari modifikasi variabel CSS global.

---

## Soal 4 — Membuat Halaman Baru dari Link `404`
- **Branch:** `soal-4`
- **Tugas:**
  - Pilih salah satu menu navigasi yang saat ini masih menampilkan halaman error `404` (*Deployments* atau *Settings*).
  - Buat halaman baru menggunakan konvensi file-based routing SvelteKit agar rute tersebut dapat diakses, lalu isi dengan tampilan sederhana dan minimal satu interaksi client-side (misalnya filter daftar deployment atau form pengaturan lokal menggunakan Svelte 5 `$state`).
- **Clue:** Target rute `404` berasal dari `/deployments` atau `/settings`; buat file `+page.svelte` pada folder rute yang sesuai di dalam `src/routes/`.
- **Outcome:**
  - Rute yang dipilih tidak lagi menampilkan halaman `404`, melainkan merender halaman baru yang rapi, konsisten dengan layout dan variabel warna global, serta memiliki interaksi yang berjalan normal.

---

## Soal 5 — Penggabungan Branch (`git merge`)
- **Branch:** `soal-5`
- **Tugas:**
  - Buat branch `soal-5` dari `main`, lalu gabungkan (`git merge`) hasil pengerjaan dari branch `soal-1`, `soal-2`, `soal-3`, dan `soal-4` secara berurutan ke dalam branch `soal-5`.
  - Apabila muncul *merge conflict* saat penggabungan, selesaikan dengan teliti tanpa menghilangkan fitur dari soal sebelumnya.
  - Pastikan seluruh hasil gabungan berjalan normal bersama serta lolos pemeriksaan lint dan build.
- **Clue:** Jalankan `git merge soal-1`, `git merge soal-2`, dan seterusnya dari branch `soal-5`, lalu verifikasi menggunakan `npm run lint` dan `npm run build`.
- **Outcome:**
  - Branch `soal-5` memuat gabungan utuh seluruh fitur dari `soal-1` s/d `soal-4` dengan riwayat *merge* yang bersih dan tanpa sisa conflict.
  - Aplikasi pada branch `soal-5` berjalan lengkap tanpa error saat dijalankan, di-lint, maupun di-build, dan siap diajukan sebagai Pull Request.

---

## Soal 6 — Hosting Aplikasi di Vercel
- **Branch:** `soal-6`
- **Tugas:**
  - Gunakan hasil gabungan lengkap dari branch `soal-5` sebagai basis pengerjaan branch `soal-6`.
  - Pastikan proyek siap dideploy ke **Vercel**, lakukan proses hosting/deployment repositori ke Vercel hingga live, dan catat URL hasil deployment tersebut di deskripsi Pull Request `soal-6`.
- **Clue:** Periksa konfigurasi adapter SvelteKit pada `vite.config.ts` (`@sveltejs/adapter-auto` atau `@sveltejs/adapter-vercel`) dan pastikan `npm run build` berjalan tanpa error sebelum deploy.
- **Outcome:**
  - Aplikasi berhasil ter-build dan ter-hosting secara publik di Vercel tanpa error build maupun runtime.
  - Seluruh fitur hasil gabungan (`soal-1` s/d `soal-5`) dapat diakses dan berfungsi normal melalui URL produksi Vercel.
