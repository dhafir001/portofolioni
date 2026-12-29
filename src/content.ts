import mono from '../assets/monotone.png'
import tama from '../assets/tamanest.png'
import m1 from '../assets/marginalia1.png'
import m2 from '../assets/marginalia2.png'
import m3 from '../assets/marginalia3.png'
import m4 from '../assets/marginalia4.png'

export const sections = [
  ['home','Home'],['about','About'],['experience','Experience'],
  ['projects','Projects'],['skills','Skills & Certs'],['cv','Curriculum Vitae'],['contact','Contact']
]
export const projects: {name:string, category:string, text:string, images?:string[], href?:string}[] = [
  {name:'CoreChiperLabs', category:'Web & Software', href:'corechiperlabs.my.id',
   text:'Brand independen untuk pengembangan perangkat lunak, portofolio digital, dan utilitas web untuk mengolah PDF, gambar, barcode, serta dokumen.'},
  {name:'Monotone',category:'Audio & AI',images:[mono],
   text:'Aplikasi pemutar musik dengan agen AI. Pengguna cukup menyebutkan judul lagu yang diinginkan, lalu agen mengunduhnya secara otomatis.'},
  {name:'Custom AI Assistants',category:'AI & Automasi',
   text:'Alexa, Atlas, dan Cia adalah asisten suara kustom yang saya kembangkan dengan orkestrasi model bahasa lokal (LLM) melalui Ollama.'},
  {name:'Marginalia: A Quiet Rebellion in Black Ink',category:'Game 3D',images:[m1,m2,m3,m4],
   text:'Game 3D dark fantasy yang saya kembangkan menggunakan Godot Engine, terinspirasi dari Clair Obscur: Expedition 33.'},
  {name:'Blindspot',category:'Web Game',href:'playblindspot.biz.id',
   text:'Game horor 3D berbasis web dengan perspektif orang pertama. Dibangun menggunakan Three.js dengan rangkaian audio dan narasi suara kustom.'},
  {name:'CoreChiperSR',category:'Desktop',
   text:'Aplikasi pemulihan berkas dan utilitas desktop kustom yang saya bangun dengan Python dan Tkinter.'},
  {name:'TamaNest',category:'Mobile',images:[tama],
   text:'Aplikasi hewan peliharaan virtual untuk perangkat seluler yang dikembangkan lintas platform dengan Flutter.'},
]
// Portfolio heading, full description, tab label and the short rows on the monitor.
export const skills = [
  ['Produktivitas & Teknik Sipil','Microsoft Office (Word, Excel, PowerPoint), AutoCAD, ETABS, SketchUp, ArcGIS, SPSS, survei lapangan, manajemen proyek konstruksi, serta Keselamatan dan Kesehatan Kerja (K3).',
   'Sipil & K3',['Word, Excel, PowerPoint','AutoCAD, ETABS, SketchUp','ArcGIS, SPSS, survei lapangan','Manajemen konstruksi dan K3']],
  ['Pemrograman & Pengembangan Software','Python (Tkinter, Manim, automasi), HTML5, CSS3, JavaScript, TypeScript, Dart, Flutter, dan bahasa pemrograman lainnya. Pengembangan website, aplikasi mobile dan desktop, program kustom, Three.js, WebGL, Git & GitHub.',
   'Software',['Python, Tkinter, Manim, automasi','HTML5, CSS3, JavaScript, TypeScript','Dart, Flutter, Git dan GitHub','Three.js, WebGL, web dan desktop']],
  ['AI, Game Dev & Cybersecurity','Pengembangan asisten dan agen AI (Ollama dan LLM lokal), game 3D (Godot Engine, Unity, Flax Engine, Blender), cybersecurity dan analisis ancaman.',
   'AI & Game',['Agen AI, Ollama dan LLM lokal','Game 3D, Godot Engine, Unity','Flax Engine dan Blender','Cybersecurity, analisis ancaman']]
] as const
export const certs = [
  ['UIN Syarif Hidayatullah Jakarta','Seminar Pengembangan Profesi K3'],
  ['Cisco Networking Academy','Python Essentials 2','Data Science Essentials With Python','Managing a Business Venture','Cyber Threat Management','Ethical Hacker'],
  ['AttackIQ','MITRE ATT&CK Security Stack Mappings (AWS)','Agentless Threat Emulation with AttackIQ Flex v3','Advanced Cyber Threat Intelligence Writing (Crafting Actionable Reports)']
]
