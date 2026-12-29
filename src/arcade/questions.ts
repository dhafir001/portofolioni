import {choose} from './pixel'
export type Question={topic:string,prompt:string,choices:string[],answer:string,why:string}
export function shuffle<T>(values:T[]):T[]{
 const a=[...values]
 for(let i=a.length-1;i>0;i--){const k=choose(i+1);[a[k],a[i]]=[a[i],a[k]]}
 return a
}
// Every pair can be tested in either direction. Distractors stay within their subject.
function pairs(topic:string,left:string,right:string,rows:string){
 return {topic,left,right,items:rows.split(';').map(s=>s.split('|'))}
}
const topics=[
 pairs('Geografi','Negara','Ibu kota',
 'Kanada|Ottawa;Australia|Canberra;Brasil|Brasília;Turki|Ankara;Maroko|Rabat;Vietnam|Hanoi;Filipina|Manila;Laos|Vientiane;Mesir|Kairo;Korea Selatan|Seoul;Selandia Baru|Wellington;Argentina|Buenos Aires;Thailand|Bangkok;Peru|Lima;India|New Delhi;Portugal|Lisboa;Pakistan|Islamabad;Kenya|Nairobi;Nepal|Kathmandu;Swedia|Stockholm;Polandia|Warsawa;Finlandia|Helsinki;Norwegia|Oslo;Irlandia|Dublin'),
 pairs('Kimia','Unsur','Lambang unsur',
 'Besi|Fe;Emas|Au;Perak|Ag;Tembaga|Cu;Timbal|Pb;Timah|Sn;Natrium|Na;Kalium|K;Kalsium|Ca;Karbon|C;Oksigen|O;Hidrogen|H;Nitrogen|N;Fosfor|P;Aluminium|Al;Magnesium|Mg;Seng|Zn;Raksa|Hg;Silikon|Si;Belerang|S;Helium|He;Klorin|Cl;Fluorin|F;Kromium|Cr;Boron|B;Nikel|Ni'),
 pairs('Fisika','Besaran','Satuan SI',
 'Kuat arus listrik|Ampere;Intensitas cahaya|Kandela;Jumlah zat|Mol;Suhu termodinamik|Kelvin;Gaya|Newton;Usaha|Joule;Daya|Watt;Tekanan|Pascal;Frekuensi|Hertz;Muatan listrik|Coulomb;Beda potensial listrik|Volt;Hambatan listrik|Ohm;Kapasitansi|Farad;Induktansi|Henry;Fluks magnet|Weber;Kerapatan fluks magnet|Tesla;Iluminansi|Lux;Fluks cahaya|Lumen;Aktivitas radioaktif|Becquerel;Konduktansi listrik|Siemens'),
 pairs('Bahasa Indonesia','Kata','Makna paling dekat',
 'Absah|Sah;Andal|Dapat dipercaya;Cermat|Teliti;Rentan|Mudah terkena;Kendala|Hambatan;Lugas|Tanpa basa-basi;Usang|Sudah kuno;Mandiri|Tidak bergantung pada orang lain;Konsisten|Taat asas;Kontras|Perbedaan mencolok;Rancu|Kacau;Timpang|Tidak seimbang;Lestari|Tetap terpelihara;Pelik|Rumit;Relasi|Hubungan;Lazim|Umum;Kerap|Sering;Amat|Sangat;Dampak|Pengaruh;Padu|Menyatu;Gemar|Suka'),
 pairs('Komputasi','Konsep','Ciri khas',
 'Stack|Terakhir masuk, pertama keluar;Queue|Pertama masuk, pertama keluar;Pencarian biner|Membagi dua rentang data terurut;Rekursi|Fungsi memanggil diri sendiri;Array|Kumpulan elemen berindeks;Boolean|Nilai benar atau salah;Integer|Tipe bilangan bulat;String|Deretan karakter;Kompilator|Menerjemahkan kode sumber ke kode target;Pseudocode|Uraian algoritma menyerupai kode;CSS|Mengatur gaya halaman web;HTML|Bahasa markah untuk struktur halaman web;SQL|Bahasa kueri basis data relasional;SVG|Format grafis vektor berbasis XML;PNG|Format raster dengan kompresi lossless dan kanal alfa;JSON|Format pertukaran data dengan objek dan larik;CPU|Unit pemrosesan pusat;RAM|Memori akses acak;GPU|Unit pemrosesan grafis;SSD|Media penyimpanan solid-state'),
 pairs('Geografi lanjut','Negara','Ibu kota',
 'Kirgizstan|Bishkek;Uzbekistan|Tashkent;Mongolia|Ulaanbaatar;Georgia|Tbilisi;Armenia|Yerevan;Azerbaijan|Baku;Estonia|Tallinn;Latvia|Riga;Lituania|Vilnius;Slovenia|Ljubljana;Slovakia|Bratislava;Kroasia|Zagreb;Albania|Tirana;Rumania|Bukares;Bulgaria|Sofia;Ekuador|Quito;Uruguay|Montevideo;Paraguay|Asunción;Guyana|Georgetown;Suriname|Paramaribo;Ghana|Accra;Senegal|Dakar;Rwanda|Kigali;Ethiopia|Addis Ababa;Ukraina|Kyiv;Islandia|Reykjavík'),
 pairs('Matematika','Istilah','Definisi',
 'Median|Nilai tengah data terurut;Modus|Nilai yang paling sering muncul;Rerata aritmetika|Jumlah nilai dibagi banyak data;Jangkauan|Nilai maksimum dikurangi minimum;Simpangan baku|Akar kuadrat varians;Hipotenusa|Sisi di depan sudut siku-siku;Apotema sisi poligon beraturan|Jarak pusat ke sisi;Jari-jari lingkaran|Jarak dari pusat ke titik pada lingkaran;Diameter|Tali busur melalui pusat;Garis singgung lingkaran|Garis yang menyentuh lingkaran di satu titik;Faktorial n positif|Hasil kali bilangan bulat dari 1 sampai n;Bilangan prima|Bilangan asli dengan tepat dua faktor positif;Bilangan rasional|Dapat ditulis p/q dengan p dan q bulat, q ≠ 0;Matriks identitas|Matriks persegi berdiagonal utama satu dan nol di luar diagonal;Sudut lancip|Lebih dari 0° dan kurang dari 90°;Sudut tumpul|Lebih dari 90° dan kurang dari 180°;Sudut refleks|Lebih dari 180° dan kurang dari 360°'),
 pairs('Teknik sipil','Istilah','Fungsi atau makna',
 'Fondasi|Meneruskan beban bangunan ke tanah;Bekisting|Cetakan sementara untuk beton segar;Sengkang balok|Tulangan melintang penahan geser;Slump test|Mengukur konsistensi beton segar;Curing beton|Menjaga kondisi kelembapan dan suhu selama pengerasan;Abutmen|Penopang di ujung jembatan;Drainase|Mengalirkan kelebihan air;Gorong-gorong|Saluran air melintas di bawah jalan;Dinding penahan tanah|Menahan tekanan tanah lateral;Trotoar|Jalur pejalan kaki di sisi jalan;Median jalan|Pemisah jalur lalu lintas berlawanan;Elevasi|Ketinggian terhadap acuan;Kontur|Garis penghubung titik dengan elevasi sama;Theodolit|Alat ukur sudut horizontal dan vertikal;Waterpass optik|Alat sipat datar untuk beda tinggi;Agregat halus|Contohnya pasir untuk campuran beton;Kantilever|Balok terjepit pada satu ujung dan bebas pada ujung lain;Bentang sederhana|Balok bertumpu sendi dan rol di kedua ujung'),
 pairs('Ilmu bumi','Istilah','Makna',
 'Episentrum|Titik permukaan bumi tepat di atas pusat gempa;Hiposentrum|Lokasi awal pelepasan energi gempa di dalam bumi;Seismograf|Alat perekam getaran gempa;Barometer|Alat pengukur tekanan udara;Anemometer|Alat pengukur kecepatan angin;Higrometer|Alat pengukur kelembapan udara;Ombrometer|Alat pengukur curah hujan;Isobar|Garis yang menghubungkan titik bertekanan sama;Isoterm|Garis yang menghubungkan titik bersuhu sama;Delta|Endapan di muara sungai yang membentuk daratan;Meander|Kelokan sungai;Abrasi pantai|Pengikisan pantai oleh gelombang dan arus;Evaporasi|Perubahan air cair menjadi uap;Kondensasi|Perubahan uap air menjadi titik air;Infiltrasi|Masuknya air dari permukaan ke dalam tanah;Troposfer|Lapisan atmosfer terbawah;Stratosfer|Lapisan atmosfer dengan konsentrasi ozon tinggi;Lava|Magma yang mencapai permukaan bumi'),
 pairs('Kimia lanjut','Unsur','Lambang unsur',
 'Antimon|Sb;Wolfram|W;Platina|Pt;Bismut|Bi;Kobalt|Co;Mangan|Mn;Molibdenum|Mo;Titanium|Ti;Vanadium|V;Selenium|Se;Kadmium|Cd;Kripton|Kr;Xenon|Xe;Neon|Ne;Radon|Rn;Stronsium|Sr;Barium|Ba;Berilium|Be;Litium|Li;Rubidium|Rb;Sesium|Cs;Telurium|Te;Paladium|Pd;Iridium|Ir;Osmium|Os;Bromin|Br;Arsen|As;Zirkonium|Zr;Tantalum|Ta;Galium|Ga')
]
export const facts=topics.reduce((s,t)=>s+t.items.length,0)
function memory(level:number,offset:number):Question {
 const t=topics[(choose(5)+offset)%5+(level>10||Math.random()<level/22?5:0)]
 const set=shuffle(t.items).slice(0,4),reverse=choose(2),[a,b]=set[0]
 const label=reverse?t.right:t.left
 const prompt=label+' “'+set[0][reverse]+'”. '+(reverse?t.left:t.right)+' yang tepat?'
 return {topic:t.topic,prompt,answer:set[0][1-reverse],choices:shuffle(set.map(pair=>pair[1-reverse])),why:a+' — '+b+'.'}
}
function calculation(level:number,family:number):Question{
 const n=2+choose(8+level),m=3+choose(7+level),k=2+choose(6)
 function num(topic:string,prompt:string,answer:number,why:string,step=1){
   const opts=shuffle([-3,-2,-1,1,2,3,4,5,6]).map(v=>v*step+answer).filter(v=>v>=0).slice(0,3)
   return {topic,prompt,answer:String(answer),choices:shuffle([...opts,answer].map(String)),why}
 }
 const a=n*k,b=m*k
 switch(family){
 case 0:return num('Aljabar',k+'(x + '+m+') = '+(a+b)+'. Berapa x?',n,'Bagi kedua ruas dengan '+k+', lalu kurangi '+m+'.')
 case 1:return num('Barisan','Barisan aritmetika dimulai dari '+m+' dengan beda '+k+'. Suku ke-'+n+'?',m+(n-1)*k,'Suku ke-n = suku awal + (n − 1) × beda.',k)
 case 2:return num('Geometri','Trapesium bersisi sejajar '+m+' dan '+n+' cm, tinggi '+(2*k)+' cm. Luasnya dalam cm²?',(m+n)*k,'Jumlahkan sisi sejajar, kalikan tinggi lalu bagi dua.',k)
 case 3:return num('Skala','Pada peta 1 : '+(k*10000)+', panjang jalan '+n+' cm. Berapa meter di lapangan?',n*k*100,'Kalikan jarak peta dengan penyebut skala, bagi 100 untuk meter.',100)
 case 4:return num('Statistika','Rerata '+n+' nilai adalah '+m+'. Satu nilai ditambah '+a+'. Rerata baru?',m+k,'Total naik '+a+', maka rerata naik '+k+'.')
 case 5:return num('Fisika','Benda '+n+' kg mula-mula diam. Gaya neto '+a+' N bekerja selama '+m+' s. Kecepatan akhir dalam m/s?',k*m,'Percepatan = gaya ÷ massa. Kalikan dengan waktu.',k)
 case 6:return num('Aritmetika','Harga awal '+a*10+' ribu didiskon '+k*10+'%. Berapa ribu yang dibayar?',a*(10-k),'Kalikan harga awal dengan '+(100-10*k)+'%.',a)
 case 7:return num('Geometri','Volume balok '+n+' × '+m+' × '+k+' cm dalam cm³?',n*m*k,'Panjang × lebar × tinggi.',k)
 case 8:return num('Kombinatorika','Ada '+(n+3)+' peserta. Berapa cara memilih ketua dan wakil yang berbeda?',(n+3)*(n+2),'Urutan penting, ada '+(n+3)+' × '+(n+2)+' pilihan.',n+2)
 case 9:return num('Logika kode','x mulai dari '+m+'. Ulangi '+k+' kali perintah x ← 2x + 1. Nilai akhir?',(m+1)*2**k-1,'Setiap langkah melipatgandakan x + 1. Hasil = ('+m+' + 1) × 2^'+k+' − 1.')
 case 10:return num('Aljabar','x + y = '+(n+m)+' dan 3x + 2y = '+(3*n+2*m)+'. Berapa x?',n,'Kurangi persamaan kedua dengan dua kali persamaan pertama.')
 case 11:return num('Bilangan','Berapa sisa pembagian '+(n*n+m)+' oleh '+(k+5)+'?',(n*n+m)%(k+5),'Kurangi dengan kelipatan terbesar dari '+(k+5)+' yang tidak melebihi bilangan itu.')
 case 12:return num('Peluang','Dua dadu standar berbeda warna dilempar. Berapa pasangan terurut menghasilkan jumlah '+(k+3)+'?',6-Math.abs(7-k-3),'Ada enam cara untuk jumlah tujuh. Kurangi dengan selisih dari tujuh.')
 case 13:return num('Barisan','Tentukan jumlah '+n+' suku awal barisan aritmetika dengan suku pertama '+m+' dan beda '+k+'.',n*(2*m+(n-1)*k)/2,'Rata-rata suku pertama dan terakhir dikalikan jumlah suku.',n)
 case 14:return num('Mekanika','Benda bermassa '+2*n+' kg bergerak '+k+' m/s. Berapa energi kinetik dalam joule?',n*k*k,'Energi kinetik = ½ × massa × kecepatan².',n)
 case 15:return num('Kombinatorika','Dari '+(n+5)+' orang dipilih tiga orang tanpa urutan. Ada berapa pilihan?',(n+5)*(n+4)*(n+3)/6,'Hitung n × (n − 1) × (n − 2) ÷ 6.',n+3)
 case 16:return num('Kalkulus','Jika f(x) = '+k+'x³ − '+m+'x, berapa nilai turunan pertama di x = '+n+'?',3*k*n*n-m,'Turunannya adalah '+(3*k)+'x² − '+m+'.',n)
 case 17:return num('Logika kode','Untuk i dari 1 sampai '+n+', program mencetak i + '+k+' bintang per baris. Berapa total bintang?',n*(n+1)/2+k*n,'Jumlah 1 hingga n adalah n(n + 1)/2. Tambahkan n × '+k+'.',n)
 case 18:return num('Aljabar','Jika p dan q akar x² − '+(n+m)+'x + '+n*m+' = 0, berapa p² + q²?',n*n+m*m,'Gunakan (p + q)² − 2pq. Jumlah akar '+(m+n)+', hasil kali '+n*m+'.',2)
 case 19:return num('Hidraulika','Air mengalir melalui penampang '+a+' cm² dengan laju '+m+' m/s. Berapa laju dalam m/s jika penampang menjadi '+n+' cm² dan debit tetap?',m*k,'Luas × kecepatan konstan. Kalikan kecepatan awal dengan '+k+'.',k)
 case 20:return num('Geometri','Segitiga siku-siku berkaki '+3*n+' dan '+4*n+' cm. Berapa jari-jari lingkaran dalamnya dalam cm?',n,'Jari-jari = (jumlah kaki − sisi miring) / 2. Sisi miringnya '+5*n+' cm.')
 case 21:return num('Bilangan','Berapa banyak kelipatan '+k+' dari 1 sampai '+(a+m)+' termasuk batas?',Math.floor((a+m)/k),'Bagi batas atas dengan '+k+' dan bulatkan ke bawah.')
 case 22:return num('Peluang','Kotak berisi '+m+' bola merah dan '+n+' biru, semuanya berbeda. Berapa pasangan tak berurutan yang sewarna?',(n*(n-1)+m*(m-1))/2,'Jumlahkan kombinasi dua merah dan kombinasi dua biru.')
 default:return num('Logika','Kran A mengisi bak dalam '+a*(k+1)+' menit, B dalam '+n*(k+1)+' menit. Berapa menit bila bersama?',a,'Jumlahkan laju kedua kran. Waktu bersama = A × B ÷ (A + B).')
 }
}
// Keep the last 120 prompts across retries, including page reloads.
const key='senja-trivia-recent-v1'
let recent:string[]=[]
try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))recent=saved.slice(-120)}catch{}
export function drawSet(level:number){
 const pool=shuffle(Array.from({length:level<=6?10:level<=13?12:11},(_,i)=>i+(level<=6?0:level<=13?6:13)))
 const pack:Question[]=[]
 for(const family of shuffle([pool[0],pool[1],pool[2],-1,-2])){
   let q:Question,tries=0
   do{
     q=family<0?memory(level,-family):calculation(level,tries>=40?pool[3]:family)
     tries++
   }while((recent.includes(q.prompt)&&tries<90)||pack.some(v=>v.prompt===q.prompt))
   pack.push(q);recent.push(q.prompt)
 }
 recent=recent.slice(-120)
 try{localStorage.setItem(key,JSON.stringify(recent))}catch{}
 return pack
}
