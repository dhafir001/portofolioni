import {projects,skills,certs} from './content'
import {places} from './locations'
import unsam from '../assets/logo unsam.png'

export const chapters=[0,6.3,11.055,14.36,24.544,32.155,35.3]
export const length=35.3
export const streetTiming={cycleLength:16.4,walkStart:4.58,walkEnd:11.49,start:11.064,pace:.035}
export const clamp=(x:number)=>Math.max(0,Math.min(1,x))
export function smooth(a:number,b:number,x:number){
 const f=clamp((x-a)/(b-a))
 return f*f*(3-2*f)
}
export function windowAt(x:number,a:number,b:number,c:number,d:number){
 return smooth(a,b,x)*(1-smooth(c,d,x))
}
export type Beat={at:number,end:number,title:string,body:string,project?:number,slide?:number,logo?:string}
const entries:Beat[]=[
 {at:.51,end:1.8,title:'M. Dhafir Hawari',body:'Memadukan ketepatan analisis Teknik Sipil & K3 dengan kreativitas pengembangan perangkat lunak, game, AI, serta teknologi digital.'},
 {at:5.98,end:6.94,title:'Tentang Saya',body:'Lulusan Teknik Sipil dengan latar belakang di bidang infrastruktur, keselamatan pejalan kaki, Keselamatan dan Kesehatan Kerja (K3), serta manajemen proyek konstruksi.'},
 {at:7.96,end:8.25,title:'Universitas Samudra',body:'S-1 Teknik Sipil, Fakultas Sains dan Teknologi. Lulus Desember 2026 dengan IPK 3.56 / 4.00.',logo:unsam},
 {at:8.6,end:9.13,title:'Fokus Utama',body:'Selain Teknik Sipil dan K3, saya mengembangkan website, aplikasi mobile, program desktop, asisten AI, automasi, dan game 3D. Saya juga mendalami cybersecurity.'},
 {at:11.724,end:11.907,title:'Penelitian Tugas Akhir',body:'Kajian Keselamatan Pejalan Kaki pada Sekolah Dasar di Kecamatan Peureulak dengan Pendekatan Walkability Index.'},
 {at:13.245,end:13.608,title:'Kerja Praktik · 3 Bulan',body:'Pada proyek pembangunan stadion sepak bola, saya membantu memantau pekerjaan lapangan, mengawasi progres konstruksi, dan mendukung penerapan dasar K3 di area proyek.'},
]
const order=[3,3,3,3,1,6,4,0,2,5]
const times=[15.9,16.94,17.63,18.32,19.01,19.81,20.61,21.36,22.11,22.86,23.61]
order.forEach((id,i)=>{
 const project=projects[id]
 entries.push({at:times[i],end:times[i+1],title:project.name,body:project.text,project:id,slide:i<4?i:0})
})
export const labPages=[25.19,25.78,26.37,26.96]
skills.forEach(([title,body],i)=>entries.push({at:labPages[i],end:labPages[i+1],title,body}))
export const displays=[28.18,28.88,29.58]
certs.forEach(([title,...items],i)=>entries.push({at:displays[i],end:displays[i]+.44,title,body:items.join(' · ')}))
entries.push({at:35,end:36,title:'Hubungi Saya',body:'Terbuka untuk peluang karier di bidang Teknik Sipil, K3, Teknologi Digital, maupun kolaborasi proyek.'})
export const beats=entries
export const seekPoints=[0,...entries.map((b,i)=>Math.min(length,b.at+(i===2?.143:i===4?.093:i===5?.205:i>=19&&i<=21?.16:.32)))]
// Spend more of the scroll distance on travelling and on each water entry.
const timing=[[0,0],[1.8,1.55],[3.1,4.32],[5.97,7.14],[6.94,8.2],[7.224,9.69],[7.46,11.44],[7.678,13.9],[7.96,16.44],[8.25,17.89],[8.6,20.21],[9.13,21.11],[9.53,23.83],[10.95,27.66],[11.064,28.54],[11.244,30.47],[11.566,34.04],[11.724,35.5],[11.907,36.73],[12.01,38.19],[12.08,39.18],[12.56,41.28],[12.91,43.37],[13.245,45.8],[13.608,47.13],[14,49.01],[14.4,52.98],[14.96,55.42],[15.9,59.47],[23.61,67.86],[24.25,70.3],[24.55,76.15],[24.69,77.5],[24.935,80.46],[25.066,81.81],[25.107,82.39],[25.19,83.13],[25.78,84.54],[26.37,86.22],[26.96,87.7],[27.18,91.92],[27.34,94.39],[28.18,99.15],[28.62,100.38],[28.88,101.33],[29.32,102.7],[29.58,103.65],[30.02,105.02],[30.82,109.28],[32,114.46],[32.22,116.26],[32.78,119.66],[33.19,122.16],[33.5,123.66],[34.18,128.36],[35,133.56],[length,134.16]]
export function remap(value:number,reverse=false){
 const input=reverse?0:1, output=1-input
 const pos=clamp(value/(reverse?length:1))*timing[timing.length-1][input]
 const i=Math.max(1,timing.findIndex(a=>a[input]>=pos))
 const a=timing[i-1],b=timing[i]
 return (a[output]+(b[output]-a[output])*(pos-a[input])/(b[input]-a[input]))/(reverse?timing[timing.length-1][1]:1)
}
export const swimRanges=[[9.53,10.95],[30.91,31.91]]
export const inWater=(value:number)=>swimRanges.some(([a,b])=>value>=a&&value<=b)
export function beatAt(time:number){
 const id=beats.findIndex(b=>b.at<=time&&b.end>time)
 return id
}
export function pace(time:number){
 if(time>=34.474)return .084
 const beat=beats[beatAt(time)]
 if(beat)return (beat.end-beat.at)/Math.max(time>=28.18&&time<=30.03?4.7:3.8,beat.body.length/27)
 if(time>=6.94&&time<8.6)return time<7.335?.091:time<7.683?.055:time<7.96?.047:.061
 if(time>=10.95&&time<12.08)return time<streetTiming.start?.063:time<11.566?streetTiming.pace:time<11.724?.043:.026
 if(time>=12.08&&time<14)return time<12.55?.107:time<12.91?.076:time<13.245?.05:.078
 if(time>=14&&time<15.9)return time<14.34?.053:time<15?.127:.108
 if(time>=23.61&&time<24.55)return time<24.26?.12:.038
 if(time>=24.55&&time<25.19)return time<24.69?.061:time<24.935?.058:time<25.066?.064:time<25.107?.025:.055
 if(time>=26.96&&time<27.34)return time<27.18?.035:.032
 if(time>=27.34&&time<=30.82)return time>28&&time<30?.102:.115
 if(time>=31.91&&time<35)return time<32.22?.105:time<33.5?.129:time<34.18?.145:.14
 if(inWater(time))return time<20?.138:.112
 if(time>1.8&&time<3.1)return .277
 if(time>=9.12&&time<9.53)return .096
 if(time>30.54&&time<30.91)return .25
 return time>3&&time<5.72?.29:.39
}

// Centerline of the continuous raised boardwalk, in metres.
export const route=[
 [-6,0,0],[0,0,0],[5,0,0],[12,.2,-4],[18.97,.6,-10],[places.campus,.6,-15],
 [24,.6,-14.48],[37,.18,-12.62],[places.school-9,0,-10],[places.school,0,-10],[places.stadium,0,-10],[places.cinema-8,.4,-6],
 [places.cinema-3,.4,-5],[places.cinema,.4,-5],[places.cinema+4,.4,-5],[places.cinema+11,.4,-6.5],[places.observatory-11,2,-13],[places.observatory-5,2.6,-19],
 [places.observatory,2.6,-24],[places.lodge,2.6,-28],[places.bedroom-20,2.6,-26],[places.bedroom-10,.8,-22],[places.bedroom,.8,-20],[places.port-14,.8,-17],[places.port,.8,-20],[places.port+8,.8,-20]
]
// time, route index, orbit angle, camera distance, height above ground, aim height, side tracking
const keys=[
 [0,1,0,7.3,1.45,1.94,0],[.6,1.21,-.09,8.3,2.7,1.28,.2],
 [1.8,1.68,-.18,8.6,3.34,1.32,.74],[2.24,2.52,-.05,8.45,4.47,1.19,.75],[2.75,3.68,-.14,8,5.85,1,.3],
 [3.1,4,.15,5.2,2.5,1.2,0],[3.62,4,0,2.5,1.37,1.18,0],
 [5.49,4,0,2.44,1.37,1.25,0],[6.1,4.61,.34,6.9,2.2,1.3,-.62],
 [7.1,4.94,.54,7.7,2.7,.98,-1.2],[8.32,5.13,.57,8.9,3.9,.95,1],
 [9.12,5.33,.31,9.5,5.4,1,.65],[9.27,6.15,.045,9.75,4.02,1.44,.72],[9.53,6.91,-.195,9.31,3.33,1.2,.68],[9.72,7.04,-.14,8.1,3.13,.92,0],
 [10.81,8.16,-.1,8,2,1,.55],[10.95,8.4,-.15,8.75,2.65,1.08,.97],
 [11.186,8.74,-.28,9.1,3.15,1.13,.73],[11.56,8.74,0,9.12,3.34,1.63,0],
 [11.736,9.264,0,8.7,2.86,1.44,0],[11.903,9.282,0,8.94,2.89,1.43,0],
 [12.017,9.696,-.38,10.9,4.62,1.69,.96],[12.109,10,0,9.24,3.24,1.72,0],
 [13.946,10,0,8.7,2.8,1.59,0],[14.134,10.534,-.33,10.3,4.54,1.4,.55],[14.27,11.149,.04,9.9,3.35,1.51,.74],
 [14.372,11.942,.136,9.214,2.951,1.829,.25],
 [14.9,11.4,.65,9.2,6.7,1.2,0],[15.9,11.97,-.08,8.7,2.6,1.99,2.65],
 [16.94,12.02,0,8.6,2.4,1.96,2.4],[18.95,12.8,0,8.6,2.45,1.96,-2.72],
 [20.61,13.78,.075,8.65,2.34,1.93,-2.95],[22.17,13.91,.26,8,2.9,1.55,-1.9],
 [23.61,14.04,.1,8.3,3.5,1.25,-.3],[24.28,14,0,8.55,3.8,1.4,0],[24.41,15.88,.09,8.64,5.72,1.19,0],
 [24.55,18,0,8.4,3.7,1,.7],[27.18,18,0,8.94,3.1,1,.57],
 [27.278,18.674,-.338,9.77,4.25,1.34,.775],[27.397,19,0,8.88,2.94,1.61,.12],
 [28.6,19.04,-.32,9.4,3.55,1,-.9],[30.75,19.04,-.05,8.7,2,1,-.9],
 [30.91,19.64,-.03,8.8,3.1,1,-.45],
 [31.41,21,-.49,8,4.8,1.3,.3],[31.91,21.72,-.13,8.22,2.8,1.1,0],[32.19,22,.035,10.2,3.34,1.94,0],[34.18,22,.035,10.2,3.34,1.94,0],
 [34.42,23,-.15,9.4,4.2,1.28,.67],[34.727,24,0,10.06,3.71,1.433,.21],[35.3,24,.035,7.85,2.3,1.1,0]
]
export function shot(time:number){
 let i=0
 while(i<keys.length-2&&time>keys[i+1][0])i++
 const a=keys[i],b=keys[i+1],f=clamp((time-a[0])/(b[0]-a[0]))
 return a.map((v,j)=>{
   const prev=keys[Math.max(0,i-1)][j],next=keys[Math.min(keys.length-1,i+2)][j]
   const m=(v-prev)*(b[j]-v)>0?(b[j]-prev)*.5:0
   const n=(b[j]-v)*(next-b[j])>0?(next-v)*.5:0
   return v+(b[j]-v)*f*f*(3-2*f)+f*(1-f)*(m*(1-f)-n*f)
 })
}






