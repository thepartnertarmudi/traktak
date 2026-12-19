# render-video

Render video [Remotion](https://www.remotion.dev/) lewat GitHub Actions.

## Cara render manual

1. Buka tab **Actions** di repo ini.
2. Pilih workflow **Render Video** di sebelah kiri.
3. Klik tombol **Run workflow**, lalu **Run workflow** lagi untuk konfirmasi.
4. Tunggu run-nya selesai (tanda centang hijau), klik run tersebut.
5. Di bagian **Artifacts** di bawah, unduh artifact **test-video** — isinya `test.mp4`.

Render juga jalan otomatis setiap ada push ke branch `main`.

## Video tes

Komposisi `TestVideo`: vertikal 720x1280, 30fps, 5 detik.
Kode ada di `src/TestVideo.tsx`, workflow di `.github/workflows/render.yml`.
