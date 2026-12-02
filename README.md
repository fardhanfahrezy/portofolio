# Portofolio Fardhan Ali Fahrezy

Website statis dengan HTML, CSS, dan JavaScript. Buka `index.html` di browser untuk melihat halaman utama. Tidak perlu npm, Node.js, atau proses build.

## Deploy ke GitHub Pages

1. Ekstrak ZIP. Buat repository publik di GitHub, misalnya `portofolio`.
2. Di repository, pilih **Add file → Upload files**. Unggah seluruh **isi** ZIP, termasuk folder `assets` dan `blogs`. Pastikan `index.html` berada di root repository.
3. Sertakan file kosong `.nojekyll`. Jika pengunggah melewatkannya, buat file bernama `.nojekyll` dari **Add file → Create new file**, lalu commit.
4. Buka **Settings → Pages**. Di **Build and deployment**, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/(root)`. Klik **Save**.
5. Setelah deploy selesai, buka URL yang muncul di **Settings → Pages**. Untuk repository bernama `portofolio`, bentuk URL-nya `https://USERNAME.github.io/portofolio/`.

Panduan resmi: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Edit konten

- `index.html` memuat profil, kontak, proyek, pendidikan, skill, dan prestasi.
- `styles.css` mengatur tampilan, layout responsif, dan warna tema.
- `script.js` mengatur tema terang/gelap, menu seluler, dan indikator gulir.
- `assets/` berisi gambar yang dipakai. Gunakan path relatif seperti `assets/profile.jpg` saat mengganti gambar.
- `blogs/` berisi dua artikel dari proyek asli. Buka melalui `blogs/welcome_to_logsfolio/` atau `blogs/how_the_blog_feature_works/` di URL portofolio. Pemutar YouTube membutuhkan koneksi internet.
