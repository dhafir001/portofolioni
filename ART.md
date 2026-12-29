# Aset visual dan suara

## Pelabuhan malam dan Sirkuit Senja

Kapal, jembatan naik, papan kontak, bendera, dan buih digambar menggunakan Three.js. Jalan, mobil, lampu kota, dan garis finis dirender secara prosedural dengan Canvas. Musik instrumental Senja Rush dan rekaman efek ombak, klakson kapal, serta mesin dibuat untuk proyek ini dengan Sound. Berkas audio ada di `public/senja-rush.mp3`, `public/waves.mp3`, `public/horn.mp3`, dan `public/engine.mp3`.

## Minigame di kapal

Ikon permainan, latar kota dan laut, karakter, boneka, serta objek permainan digambar di Canvas dengan bentuk piksel dalam `src/arcade/pixel.ts` dan `src/arcade/artwork.ts`. Siluet hiu dan tuna dibuat dalam `src/arcade/coast.ts`. Potret 12 petinju, animasi sarung tinju, penonton dan pertandingan panco digambar di `src/arcade/fighters.ts`. Musik dan efek memakai koleksi audio lokal proyek. Bunyi tembakan laser dibuat lewat Web Audio, mengikuti sakelar efek suara.

## Rumah Penghargaan

Rumah Penghargaan, piala, plakat, bianglala, kendaraan, warga, dan kucing dirender dari geometri 3D. Teks plakat bersumber dari daftar sertifikasi yang disediakan pemilik portofolio. Tampilan plakat merupakan ilustrasi untuk ruang pamer.

## Survei pejalan kaki di Peureulak

Sekolah, persimpangan, kendaraan, lampu dan murid berseragam merupakan ilustrasi voxel untuk penelitian tugas akhir. Bangunan tidak menggambarkan SD tertentu. Papan penelitian menggunakan judul dari portofolio. Pergerakan lalu lintas adalah animasi dan tidak memuat hasil pengukuran lapangan.

Suara mobil, sepeda motor, sinyal penyeberangan dan goresan pensil dibuat dengan Sound. Keempat efek disimpan di `public/survei.mp3` setelah penyesuaian volume dan transisi akhir. Web Audio mengatur arah suara kendaraan mengikuti lajur masing-masing.

## Wisuda Universitas Samudra

Bangunan kampus, aula, panggung, tata cahaya, toga dan gulungan ijazah merupakan ilustrasi voxel. Logo diambil dari berkas `assets/logo unsam.png` yang disediakan pemilik portofolio. Teks panggung merangkum data pendidikan pada portofolio. Gerakan jumbai dan konfeti dianimasikan dengan kode.

Tepuk tangan dalam `public/wisuda.mp3` dibuat dengan Sound. Suara penutup dipangkas dan diberi transisi volume lembut. Pintu aula menggunakan efek pintu geser yang juga terdengar di bioskop. Musik latar merendah selama penyerahan ijazah.

## Stadion dan efek proyek

Adegan stadion dibangun dari geometri voxel. Papan pengalaman merangkum tiga bulan kerja praktik pada proyek stadion sepak bola sesuai keterangan pemilik portofolio. Bentuk stadion, karakter pekerja, alat berat, dan kegiatan inspeksi merupakan ilustrasi. Efek memasang helm, membuka gerbang, mesin hidraulis, pukulan palu, dan alarm mundur dibuat dengan Sound dan disimpan dalam `public/stadion.mp3`.

## Musik dan efek bioskop

`public/premiere.mp3` adalah musik instrumental orisinal berdurasi 40 detik yang dibuat menggunakan Sound untuk Bioskop Senja. Piano elektrik, bas, drum dan melodi synth berpadu dalam irama city pop. Ujung audio diberi transisi volume pendek untuk mengurangi klik saat diulang. `public/boxoffice.mp3` berisi efek koin, cetakan tiket, pintu geser, kursi lipat dan proyektor yang dibuat dengan Sound. Web Audio memutar cuplikan berdasarkan gerak karakter dan pergantian proyek.

Ilustrasi CoreChiperLabs, Custom AI Assistants, Blindspot, dan CoreChiperSR dibuat dengan kode pixel art. Enam tangkapan layar asli tetap digunakan untuk Marginalia, Monotone, dan TamaNest.

## Efek suara

Tiga rekaman dibuat dengan Sound dan dikodekan ke MP3 untuk situs. Web Audio memainkan bagian rekaman sesuai aksi karakter, dengan perubahan volume dan kecepatan kecil untuk langkah dan penghargaan.

- `public/door.mp3` berisi selot pintu, engsel, langkah di lantai kayu, dan pintu yang menutup.
- `public/water.mp3` berisi suara mendarat di air, kayuhan renang, dan tetesan saat naik ke dermaga.
- `public/reward.mp3` berisi efek lompatan, ketukan menu, dan arpeggio penghargaan.

## Ilustrasi

Peta utama, karakter, air, pantulan, awan, bangunan, dan pencahayaan dibuat secara prosedural di dalam kode 3D. Potret dipakai pada kertas. Lima ilustrasi lanskap di bawah dipakai sebagai latar cadangan untuk perangkat tanpa WebGL 2. Tangkapan layar Marginalia, TamaNest, dan Monotone serta logo Unsam berasal dari folder aset pengguna.

Ilustrasi dibuat dengan ImageGen bawaan. Semua nama berkas di bawah relatif terhadap folder proyek. Sumber potret adalah foto yang disediakan pemilik. Referensi untuk latar konstruksi, kota dan observatorium adalah `public/aceh.png`. Latar orbital menggunakan `public/space.png`. Karakter, drone, ikon, dan animasi kertas digambar atau dirender di browser.

## public/aceh.png

Generate a 16:9 wide, full-bleed, exceptionally beautiful and atmospheric hand-crafted 32-bit pixel art side-scrolling game environment. A fantastical elevated view of a coastal Indonesian city and illuminated cable stayed bridge across a winding bay far below at magical blue hour, beneath a vast starry indigo sky. Strong art direction like a premium indie game's breathtaking title screen background. Authentic, visible square pixels and clean hard pixel clusters, around 640x360 pixel-art resolution scaled up sharply. Deep ink navy and indigo blue night at the top bleeding into saturated periwinkle and violet, a luminous band of coral peach and soft golden sunset exactly at the distant horizon about 56% down, silhouetted blue volcanic mountain peaks in layers. Luminous large warm cream pixel crescent moon high in the RIGHT half of the sky centered at 72% x 26%, surrounded by tiny stars, a couple diagonal short shooting stars and wisps of beautiful lavender and coral pixel clouds rimlit by apricot. A glistening bay reflects hundreds of gold lights of tiny buildings and streaks of light across the water. Beautiful elegant large cable stayed bridge with amber lights extending across right half of bay at 65% down, main pylon on right at x=85%. Atmospheric depth. Composition IMPORTANT: LEFT HALF dark & quiet with lots of negative space dark blue sky and layered shadowy mountain slopes for later text overlay. Focus all bright and detailed architecture and sunlight into RIGHT HALF. Foreground at BOTTOM ONLY: a narrow flat grassy stone ledge from left to right for a sprite to stand on, level ground line exactly at 84% of frame, grass blades, tiny yellow wildflowers, stones, deep dark navy shaded soil and vines below it. Silhouette foliage framing lower corners. Keep center-right unobstructed. No characters, no people, no UI, no typography, no text, no watermark. No blur, no smooth painted illustration. Charming, rich colors, cinematic.

## public/portrait.png

Use this photo as identity reference. Create a single square beautifully drawn, authentic 32-bit pixel art bust portrait of this same young Indonesian man with his exact hairstyle, features and likeness, give him a friendly warm smile. Wearing a deep navy casual jacket over a white T-shirt. Looking at camera, head fully visible. Rich medium warm brown skin, warm peach highlights, very dark hair. Background flat soft lavender-blue with a few sky pixel clouds. Distinct crisp square chunky pixel clusters like a 112x112 pixel JRPG dialogue portrait enlarged with nearest neighbor, clean limited palette, carefully drawn strong outlines and pixel highlights. Full bleed edge to edge. No paper, no frame, no text, no objects, no dither noise, no photo realism.

## public/site.png

Create an original full bleed 16:9 wide authentic 32-bit pixel art environment background for a side scrolling game. Match the reference's beautiful high-end art direction, crisp visible pixel clusters, clean limited vibrant palette, atmospheric depth, but a different location. No characters, no text, no UI. Leave the left half relatively quiet with muted dark tones to allow for text added later. Focus detail in right half. Retain a flat walkable platform at exactly 86% down the frame across the entire bottom as in the reference, dark below it. Blue twilight over a half built futuristic football stadium in a coastal city in Aceh. BIG golden construction tower cranes silhouetted against rich peach-pink clouds lit by sunset. Main construction site to the RIGHT of center. Intricate scaffolding, trusses, floodlights. A few lush tropical palms in silhouette. Foreground platform concrete with black and amber safety markings. No moon.

## public/city.png

Create an original full bleed 16:9 wide authentic 32-bit pixel art environment background for a side scrolling game. Match the reference's beautiful high-end art direction, crisp visible pixel clusters, clean limited vibrant palette, atmospheric depth, but a different location. No characters, no text, no UI. Leave the left half relatively quiet with muted dark tones to allow for text added later. Focus detail in right half. Retain a flat walkable platform at exactly 86% down the frame across the entire bottom as in the reference, dark below it. Set in a spectacular cyberpunk future coastal metropolis in the tropics at midnight. Huge crowded layered towers of technology, skyrails, cyan holographic luminous billboards of abstract geometric patterns (no writing), sparkling teal and electric pink neon reflections in canals far below, occasional palm silhouettes. Elevated walkway lit along rim with turquoise light. Deep indigo night. Brightest detail on right. No moon.

## public/space.png

Create an original full bleed 16:9 wide authentic 32-bit pixel art environment background for a side scrolling game. Match the reference's beautiful high-end art direction, crisp visible pixel clusters, clean limited vibrant palette, atmospheric depth, but a different location. No characters, no text, no UI. Leave the left half relatively quiet with muted dark tones to allow for text added later. Focus detail in right half. Retain a flat walkable platform at exactly 86% down the frame across the entire bottom as in the reference, dark below it. Setting: on a very high mountain observatory platform almost in orbit, overlooking a spectacular sea of sunset clouds far below, with enormous luminous lavender and peach ringed gas giant with scattered tiny moons in deep navy and purple starry cosmos in the background sky on right. Enormous white observatory telescope dome on right edge. Bright mint aurora. Breathtaking wonder. Foreground walkway high tech silver with inset orange lights.

## public/orbit.png

Create an original 16:9 full bleed 32-bit pixel art side-scrolling game scene. Match the reference's premium indie pixel art direction, depth, vivid sunset lighting, clean hard small pixel clusters. This scene is the breathtaking finale, a different setting. Our viewpoint is on a space station in orbit. Looking down at a glorious curved arc of the Earth-like Southeast Asian archipelago seen from orbit WITH A THIN BRIGHT CYAN ATMOSPHERE, deep cobalt oceans, clusters of golden coastal city lights and beautiful wisps of clouds. A brilliant warm sunrise on the curved horizon at right. Several small satellites. Dramatic sweeping aurora streaming high above in deep purple blue starry space. An enormous solar array reflecting coral light and part of the space station in the far right edge. Composition: keep the left half dark navy and relatively quiet for text added later, concentrate detail in the right half. Foreground only at very bottom: space station exterior walkway at exactly 86 percent down across the whole width for a sprite to walk on, horizontal, cyan strip lights on steel edge. No people, no characters, no text, no watermark, no typography, no lettering.

## Lab Komputer dan kamar Dhafir

Lab, kamar, perabot, ikon di layar, amplop dan sarung tinju dibentuk dengan Three.js dan Canvas. Efek keyboard dan mouse dibuat dengan Sound, dipotong dan disesuaikan volumenya dalam public/lab.mp3. Minigame memakai potongan foley yang sudah tersedia di proyek, termasuk bunyi pintu, koin, benturan dan cipratan air.

PDF CV disusun dari dokumen yang diberikan pemilik portofolio, dilengkapi topik tugas akhir dari bagian penelitian. Ilustrasi jembatan dibuat dengan bentuk vektor. Tampilan di pembaca game berasal dari render PDF yang sama.
