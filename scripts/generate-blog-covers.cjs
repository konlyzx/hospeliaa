// Generates original, article-specific editorial covers (no external images).
// Run from the repository root: node scripts/generate-blog-covers.cjs
const fs = require('node:fs');
const path = require('node:path');
const pnpm = path.resolve('node_modules/.pnpm');
const sharp = require(require.resolve('sharp', { paths: [
  path.resolve('node_modules/next'),
  ...fs.readdirSync(pnpm).filter(name => name.startsWith('sharp@')).map(name => path.join(pnpm, name))
]}));
const out = path.resolve('public/img/blog/covers');
fs.mkdirSync(out, { recursive: true });

const rect = (x,y,w,h,fill='none',rx=0,stroke='none',sw=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const ellipse = (x,y,rx,ry,fill)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const circle=(x,y,r,fill)=>ellipse(x,y,r,r,fill);
const p=(d,fill='none',stroke='none',sw=0,extras='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extras}/>`;
const g=(x,y,art,scale=1,rotate=0)=>`<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${art}</g>`;
const line=(x,y,x2,y2,color,sw=6,extras='')=>p(`M${x} ${y}L${x2} ${y2}`,'none',color,sw,extras);
const ink='#183c57', blue='#255fbb', pale='#ebf2fc', paper='#fff9eb', mint='#78bca8', ochre='#e4aa5d', terr='#c56e52', light='#faf5e8', mist='#d9e8e6', sky='#97bee0';
const pin=(fill=blue)=>p('M0 52S-34 21-34-5a34 34 0 0 1 68 0C34 21 0 52 0 52Z',fill)+circle(0,-4,11,paper);
function facade(w,h,fill=paper,glass=sky,cols=3,rows=4){
  let s=rect(0,0,w,h,fill,3)+rect(0,0,w,12,ink,2);
  const a=(w-24)/cols,b=(h-30)/(rows+1);
  for(let i=0;i<cols;i++) for(let j=0;j<rows;j++) s+=rect(15+i*a,24+j*b,a-7,b-10,glass,1);
  return s+rect(w*.39,h-32,w*.22,32,ink,2);
}
const hillscape=(c1,c2,c3)=>p('M0 508L0 352Q162 343 303 215Q387 142 489 237Q571 312 644 309Q725 307 794 212Q910 69 1011 217Q1124 317 1200 317V750H0Z',c1)+p('M0 519Q144 388 281 407Q379 420 487 353Q576 301 688 377Q776 443 880 411Q1094 322 1200 406V750H0Z',c2)+p('M0 545Q175 494 356 555Q495 600 617 560Q832 489 1015 521Q1126 516 1200 503V750H0Z',c3);
function house(color=paper,roof=terr,window=sky){return p('M0 68L98 0l98 68Z',roof)+rect(19,65,158,109,color,2)+rect(79,94,42,80,ink,3)+rect(32,92,33,35,window,2)+rect(136,92,29,35,window,2)+rect(9,168,178,11,roof,4);}
function calendar(header=blue){return rect(0,0,220,200,paper,18,ink,5)+p('M0 48V20Q0 0 20 0H200Q220 0 220 20V48Z',header)+line(48,-15,48,24,ink,10)+line(174,-15,174,24,ink,10)+Array.from({length:15},(_,i)=>rect(27+i%5*35,70+Math.floor(i/5)*36,24,22,i===7||i===8?header:'#dee5ec',5)).join('');}
function checklist(){return rect(0,0,228,290,paper,18,ink,6)+rect(55,-15,118,36,ochre,12,ink,5)+[58,112,166,220].map(y=>rect(23,y,30,29,mist,5)+p(`M31 ${y+14}l7 7l12-14`,'none',ink,4)+line(68,y+15,196,y+15,sky,5)).join('');}
function bed(c=sky){return rect(0,7,14,108,ink,4)+rect(12,44,195,54,c,13,ink,5)+rect(29,46,47,25,paper,8)+p('M12 64h198v43H12Z',c,ink,5)+line(205,102,205,115,ink,9);}
function tree(c=mint){return p('M25 85v52','none',ink,6)+p('M25 10Q67 34 55 72Q58 98 25 100Q-13 99 -6 73Q-14 48 25 10Z',c);}
function luggage(c=terr){return rect(38,0,68,42,'none',10,ink,9)+rect(0,35,142,179,c,19,ink,6)+line(40,55,40,189,paper,4)+line(100,55,100,189,paper,4)+circle(28,221,8,ink)+circle(114,221,8,ink);}
function map(){return p('M0 26L74 0l79 25l78-25v143l-78 26l-79-27l-74 27Z',paper,ink,5)+line(74,0,74,142,sky,4)+line(153,26,153,168,sky,4)+p('M22 112Q70 73 100 102Q139 130 191 65','none',blue,4,'stroke-dasharray="8 10"');}
function plant(){return rect(0,86,67,59,terr,6)+p('M33 90V27Q7 24 4 2Q31 1 35 32Q61 32 67 11Q46 7 35 32Q31 52 22 58Q7 55 5 43Q20 42 33 63','none',ink,5);}
const covers = {
 'arriendo-apartamentos-cali-sur': ['#dbebee','#abc9c6','#5b948b', 'Ilustración de cuatro edificios del sur de Cali conectados por un recorrido', ()=>
  hillscape('#bed7dd','#91bfb3','#d0e3d7')+circle(923,170,81,'#ffedbf')+
  p('M155 580Q382 562 388 469T643 474T1019 568','none',paper,26)+p('M155 580Q382 562 388 469T643 474T1019 568','none',ink,4,'stroke-dasharray="16 23"')+
  g(173,312,facade(142,182,'#ede7d3',sky,2,3))+g(379,219,facade(151,240,paper,sky,3,4))+g(595,301,facade(139,166,'#c7dfdf','#85aeb7',2,3))+g(840,248,facade(138,202,'#f3e4c1','#9fc8cb',2,3))+
  g(248,529,pin(terr),.62)+g(516,464,pin(blue),.62)+g(702,501,pin('#458e7d'),.62)+g(940,533,pin(ochre),.62)],
 'predicciones-viaje-2026-hospedaje-colombia': ['#e9ecfb','#cbd1f3','#7389d7','Ilustración de una maleta y un pasabordo sobre una ruta aérea punteada',()=>
  circle(591,360,280,'#f5ecdd')+p('M95 370Q229 103 428 192T827 211Q1076 176 1110 435','none','#667dc2',7,'stroke-dasharray="14 22"')+
  g(367,243,luggage('#7897da'),1.55,-13)+g(545,386,rect(0,0,270,127,paper,21,ink,5)+line(181,10,181,118,ink,3,'stroke-dasharray="5 7"')+line(33,42,119,42,blue,9)+line(33,68,144,68,sky,7)+line(33,95,104,95,sky,7)+p('M200 64l14 6l28-20l6 5l-18 24l14 13l-4 5l-25-13l-10 4Z',blue),1,14)+g(977,329,pin(terr),1)+g(199,246,pin(blue),.75)],
 'inversion-alquiler-apartamentos-amoblados-colombia': ['#f5ecdc','#ecd5b2','#b88851','Ilustración de un edificio, columnas de costos y una calculadora',()=>
  ellipse(604,594,428,43,'#dbc297')+g(190,260,facade(217,316,'#e9ab76','#8cb9cb',3,5))+g(471,217,rect(0,0,386,318,paper,30,ink,5)+line(42,265,342,265,ink,5)+rect(58,187,47,76,'#75b4a2',9)+rect(126,141,47,122,ochre,9)+rect(195,104,47,159,'#80abc6',9)+rect(263,68,47,195,blue,9),1,-5)+g(784,398,rect(0,0,143,191,ink,17)+rect(16,17,111,42,'#cce5dd',6)+Array.from({length:12},(_,i)=>rect(18+i%3*37,82+Math.floor(i/3)*23,27,14,i===11?ochre:'#8eabc1',3)).join(''),1.1,10)+circle(932,231,65,'#ffefce')],
 'alojamientos-en-cali-guia-completa': ['#e5ecfa','#a9c5e5','#749ab9','Ilustración de una guía abierta con mapa, alojamiento y notas de viaje',()=>
  ellipse(610,582,433,48,'#aac5df')+g(244,244,p('M0 25Q152 -15 355 50Q537 -10 700 31V365Q533 320 355 373Q162 310 0 351Z',paper,ink,8)+p('M355 50v323','none',ink,5)+p('M33 65Q169 42 318 91V302Q145 248 34 278Z','#d8e9e8')+g(74,114,map(),.83)+g(238,131,pin(terr),.68)+g(451,105,house('#eddbaf',blue,sky),.8)+line(435,278,620,278,ink,7)+line(435,310,574,310,sky,7))+circle(916,169,74,'#ffefcc')],
 'mejores-zonas-para-alojarte-en-cali': ['#d9e9ee','#bdd8cd','#5b9487','Ilustración del norte, sur y oeste de Cali con montañas y tres marcadores',()=>
  hillscape('#b5d1d7','#90b9b2','#d9e1c0')+circle(799,180,76,'#fff1c5')+p('M0 668Q235 486 465 574T735 580Q931 486 1200 565','none','#edfaf9',68)+p('M0 668Q235 486 465 574T735 580Q931 486 1200 565','none','#8ac4c9',39)+
  g(160,376,house(paper,terr,'#9abbbd'),.84)+g(517,344,facade(104,184,'#e0be92','#8db6c0',2,4))+
  g(833,336,facade(110,182,'#f3dfb2','#8db6c0',2,4))+g(262,328,pin(terr),1.15)+g(564,285,pin(blue),1.15)+g(893,270,pin('#428f7b'),1.15)],
 'apartamentos-por-dias-en-cali': ['#e7efec','#a8cbca','#67a2a4','Ilustración de un calendario de pocos días junto a la llave del alojamiento',()=>
  circle(616,384,276,'#ebf2e2')+ellipse(619,570,384,46,'#9ebdbc')+g(301,243,calendar('#3c857f'),1.55,-9)+g(746,337,p('M37 90a50 50 0 1 1 39-83a50 50 0 0 1-3 72l83 77v32h-34v-23h-24v-24L61 108Z',ochre,ink,6)+circle(41,46,20,'#f7e8c3'),1.06,12)+p('M136 490l21-12 13 18-21 12Zm849-196l25 7-8 23-25-7Z',paper)],
 'donde-hospedarse-en-cali-apartamento-amoblado': ['#e7ecf7','#b5cbe3','#729ec1','Ilustración de un edificio residencial junto a un plano de calles y una brújula',()=>
  circle(620,359,259,'#ecf1ed')+g(188,318,map(),2,-10)+g(666,216,facade(222,331,paper,'#8ab3d1',3,5))+g(911,441,circle(0,0,88,paper)+p('M-43 42L-18-18L43-42L18 18Z',blue,ink,4)+p('M-43 42L-18-18L18 18Z',ochre)+circle(0,0,6,ink),.85)+g(369,386,pin(terr),1.2)],
 'los-mejores-apartamentos-amoblados-en-cali-para-tus-vacaciones': ['#f3e8d6','#e3ceb3','#b89970','Ilustración de un apartamento de vacaciones con sofá, ventana a las montañas y una maleta',()=>
  rect(0,470,1200,280,'#e0c6a5')+rect(194,139,512,334,ink,20)+rect(211,156,478,300,'#aadbeb',10)+p('M211 412L361 251Q385 230 411 255L508 338L582 265Q609 239 634 271L689 328V456H211Z','#75a693')+circle(572,222,39,'#fff1c1')+line(449,154,449,455,ink,9)+ellipse(583,593,378,39,'#c6ae8d')+
  rect(329,418,420,135,'#797f9e',28,ink,6)+rect(303,479,472,96,'#90a8bb',26,ink,6)+rect(368,454,102,56,'#e0ad69',13,ink,3)+rect(628,464,62,46,'#e5e7e0',11,ink,3)+line(352,579,347,605,ink,8)+line(714,579,721,605,ink,8)+g(802,348,luggage(terr),.95,7)+g(138,435,plant(),.97)],
 'hotel-o-apartamento-amoblado-cali': ['#edf1fb','#cadbf2','#87aad8','Ilustración comparativa: recepción de hotel a un lado y sala con cocina de apartamento al otro',()=>
  rect(147,180,404,368,'#d9e7fb',26)+rect(649,180,404,368,'#e9e1ce',26)+g(272,232,facade(162,222,'#fdf6df','#83abd1',3,3))+
  rect(204,441,289,55,blue,12)+p('M321 435h53m-46-7q2-19 19-19t19 19m-19-25v-6','none',ink,5)+
  g(725,226,house('#eee1c1','#cb7b65','#a6ccc9'),1.23)+rect(767,435,171,51,'#7aa48d',10,ink,4)+rect(751,458,203,35,'#8bad99',8,ink,4)+
  circle(600,364,48,ink)+p('M579 365h42m-9-10 10 10-10 10m-23 7-10-10 10-10','none',paper,4)],
 'arriendo-amoblado-semana-o-mes-cali': ['#e2eee7','#b8d6c9','#6da695','Ilustración de dos calendarios, uno con una semana marcada y otro con varias semanas',()=>
  circle(630,366,257,'#e7ebcd')+g(258,259,calendar(blue),1.1,-11)+g(657,212,calendar('#408982').replace(/#dee5ec/g,'#b6d9d0'),1.32,10)+
  p('M478 511Q581 573 689 509','none',ink,6,'stroke-dasharray="10 12"')+p('M674 504L694 506L689 528','none',ink,6)+g(859,485,circle(0,0,55,paper)+p('M-21 2l14 14l29-34','none','#287b62',8),1)],
 'san-antonio-granada-o-valle-del-lili-cali': ['#e7dfef','#bfd0eb','#779cb6','Ilustración de tres zonas: una capilla en la colina, una calle de cafés y edificios residenciales',()=>
  p('M0 550Q193 378 387 541T792 521Q995 442 1200 496V750H0Z','#b3c5ad')+circle(610,215,74,'#fcf0cc')+
  g(158,318,rect(0,48,150,149,paper)+rect(52,9,43,133,paper)+p('M47 11L73-24L100 11Z',terr)+p('M19 51L75 23L132 51Z',terr)+rect(60,123,31,74,ink,13)+p('M62 69q11-18 22 0v28H62Z',sky),1.05)+
  g(499,341,rect(0,0,196,171,'#eedbbe')+rect(18,106,56,66,ink,3)+rect(95,76,73,47,sky,4)+p('M0 47h196l10 36H-10Z',terr)+[18,65,112,159].map(x=>p(`M${x} 47l-3 36h23l-1-36Z`,paper)).join('')+line(126,128,126,164,ink,4),1)+
  g(860,260,facade(130,247,paper,sky,3,4))+g(821,377,tree('#699b88'),.91)+g(234,266,pin(terr),.76)+g(602,284,pin(blue),.76)+g(936,209,pin('#428c78'),.76)],
 'alojamiento-cerca-fundacion-valle-del-lili-cali': ['#e1e9f5','#bdd5ea','#86a7c5','Ilustración de un recorrido entre un alojamiento y una clínica, con llegada señalada',()=>
  circle(598,366,277,'#f2f5ed')+g(235,300,house(paper,terr,sky),1.07)+
  g(739,243,rect(0,0,225,225,'#f6f4e5',12,ink,6)+rect(74,142,81,83,sky,8,ink,5)+rect(18,94,48,42,'#aac7d7',5)+rect(160,94,47,42,'#aac7d7',5)+p('M95 23h35v24h24v33h-24v24H95V80H71V47h24Z','#528c93'),1.03)+
  p('M324 501Q411 617 504 506Q569 426 638 490Q724 565 845 501','none',blue,7,'stroke-dasharray="16 20"')+g(582,383,pin(blue),1.24)+g(304,256,pin(terr),.68)],
 'apartamento-amoblado-teletrabajo-cali': ['#e4eff0','#b7d5cf','#76ada7','Ilustración de un escritorio de apartamento con portátil, señal de Wi-Fi y una ventana',()=>
  rect(172,138,416,295,ink,20)+rect(186,151,388,268,sky,14)+p('M186 391l131-115 75 67 95-91 87 86v82H186Z','#82b0a0')+circle(318,206,30,paper)+line(379,151,379,419,ink,8)+
  ellipse(646,605,354,31,'#8fb6aa')+rect(286,498,677,33,terr,9)+line(344,526,338,607,ink,9)+line(904,526,908,607,ink,9)+
  g(501,334,rect(0,0,291,158,ink,16)+rect(12,13,267,132,'#ebf5f0',8)+p('M-22 151H313L324 165Q315 175 289 175H0Q-23 175-31 165Z','#7c97b0',ink,5)+p('M99 64q47-45 94 0m-79 16q32-30 64 0m-49 15q17-16 34 0','none','#4a8b87',8)+circle(145,112,7,terr))+g(798,347,plant(),1.0)],
 'inventario-apartamento-amoblado-anfitriones': ['#f2e7da','#e5d7bd','#c8a676','Ilustración de una lista de inventario con ropa de cama, taza y llave',()=>
  circle(566,354,280,'#ede9d6')+ellipse(566,569,409,37,'#d6bd9b')+g(410,221,checklist(),1.32,-7)+g(178,388,rect(0,78,190,64,'#7c9eaa',11,ink,5)+rect(12,40,162,49,'#9ac8c2',11,ink,5)+rect(26,0,132,49,'#f0ab83',11,ink,5),1,-3)+
  g(787,365,p('M13 0H109V73Q109 111 61 111Q13 111 13 73Z',paper,ink,6)+p('M110 18h23q37 0 24 31q-12 20-48 20','none',ink,6)+ellipse(61,2,47,13,terr),1.05,6)+g(754,524,p('M24 1a27 27 0 1 0 21 44h77V28h-18v-15H45Z',ochre,ink,5)+circle(23,24,9,paper),1.0,-18)]
};

async function generate(){
  const credit = '# Portadas editoriales del Blog\n\nIlustraciones originales creadas para Hospelia. Son representaciones informativas: no retratan alojamientos, fachadas de clínicas ni negocios reales, ni pretenden ser mapas geográficos.\n';
  fs.writeFileSync(path.join(out, 'README.md'), credit);
  await Promise.all(Object.entries(covers).map(async ([slug,[a,b,note,alt,scene]])=>{
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="900" viewBox="0 0 1200 750"><defs><linearGradient id="bg" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><pattern id="grain" width="14" height="14" patternUnits="userSpaceOnUse"><path fill="#fff" opacity=".25" d="M1 3h1v1H1zm9 7h1v1h-1z"/></pattern></defs><rect width="1200" height="750" fill="url(#bg)"/><path d="M-40 217Q123 28 417 45Q876 -79 1226 129M-62 603Q266 722 452 647Q735 568 1239 692" fill="none" stroke="${note}" stroke-opacity=".3" stroke-width="2"/>${scene()}<rect width="1200" height="750" fill="url(#grain)"/></svg>`;
    await sharp(Buffer.from(svg)).webp({quality:85,effort:6}).toFile(path.join(out,slug+'.webp'));
  }));
  // Update only cover fields, preserve unrelated edits and line endings.
  const fields = /^(\s*)slug: ['"]([^'"]+)['"],([\s\S]+?)(^\s*cover: )[^\r\n]+([\s\S]*?^\s*coverAlt: )[^\r\n]+/gm;
  for(const file of ['posts.ts','editorial.ts']){
    const target=path.resolve('src/content/blog',file);
    const source=fs.readFileSync(target,'utf8');
    const seen = new Set();
    const updated=source.replace(fields,(full,indent,slug,middle,coverField,altField)=>{
      const item=covers[slug]; if(!item) throw new Error('No cover for '+slug);
      seen.add(slug);
      return full.split(/\r?\n/).map(line=>{
        if (/^\s*cover:/.test(line)) return line.replace(/^(\s*cover: ).*/, '$1'+JSON.stringify('/img/blog/covers/'+slug+'.webp')+',');
        if (/^\s*coverAlt:/.test(line)) return line.replace(/^(\s*coverAlt: ).*/, '$1'+JSON.stringify(item[3])+',');
        return line;
      }).join(source.includes('\r\n')?'\r\n':'\n');
    });
    const expected=[...source.matchAll(/^\s*slug: ['"]([^'"]+)['"],/gm)];
    if(seen.size!==expected.length) throw new Error('Missing article covers in '+file+': '+expected.filter(m=>!seen.has(m[1])).map(m=>m[1]));
    fs.writeFileSync(target,updated.replace(/\r{2,}\n/g, '\r\n'));
  }
}
generate().catch(error=>{console.error(error);process.exitCode=1;});
