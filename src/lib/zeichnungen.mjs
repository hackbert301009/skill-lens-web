// Eigene Zeichnungen, von Hand als SVG geschrieben. Nur Gegenstände und Hände, keine Gesichter.
// Derselbe Zeichenstil wie auf shop.skill-lens.de, damit beide Seiten zusammengehören.
//
//  - Umriss 6, Innenlinie 4, Pfeil 10. Kleine Zeichen (viewBox 48): Umriss 3,5.
//  - Geschirr und Papier weiß, Tisch und Stift koralle, Wasser und Technik blau.
//  - Gelb heißt „neu in diesem Schritt“ oder „fertig“.
const I='#1b2559',W='#fff',K='#e5734e',G='#f5a524',B='#3d5ae0',H='#dfe6ff',HB='#c9d6ff',S='#ffd98a',R='#f6c3b0',C='#fbf7f0',SAND='#f3dfd0',HAUT='#f0b48f';
const st=(w=6)=>`stroke="${I}" stroke-width="${+w.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"`;
const li=(d,w=4)=>`<path d="${d}" fill="none" ${st(w)}/>`;
const fl=(d,f,w=6)=>`<path d="${d}" fill="${f}" ${st(w)}/>`;
export const svg=(vb,inhalt,alt='',k='')=>`<svg class="bild ${k}" viewBox="${vb}" ${alt?`role="img" aria-label="${alt}"`:'aria-hidden="true"'} focusable="false">${inhalt}</svg>`;
const text=(x,y,t,g=30,m='')=>`<text x="${x}" y="${y}" ${m?`text-anchor="${m}"`:''} font-family="'Baloo 2 Variable',sans-serif" font-weight="800" font-size="${g}" fill="${I}">${t}</text>`;
const bei=(x,y,w,s,inhalt)=>`<g transform="translate(${x} ${y}) rotate(${w}) scale(${s})">${inhalt}</g>`;
export const teller=(x=150,y=159,r=74)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${W}" ${st()}/><circle cx="${x}" cy="${y}" r="${r*.64}" fill="none" ${st(4)}/>`;
export const gabel=(x=38,y=92,f=W)=>`<g transform="translate(${x} ${y})" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-15 0v34c0 14 7 18 15 20 8-2 15-6 15-20V0M0 0v128" stroke="${I}" stroke-width="20"/><path d="M-15 0v34c0 14 7 18 15 20 8-2 15-6 15-20V0M0 0v128" stroke="${f}" stroke-width="8"/></g>`;
export const loeffel=(x=262,y=92,f=W)=>`<g transform="translate(${x} ${y})"><path d="M0 50v78" stroke="${I}" stroke-width="20" stroke-linecap="round"/><ellipse cx="0" cy="24" rx="20" ry="30" fill="${f}" ${st()}/><path d="M0 52v76" stroke="${f}" stroke-width="8" stroke-linecap="round"/></g>`;
export const glas=(x=236,y=15)=>`<g transform="translate(${x} ${y})"><path d="M-22 8l6 44c2 9 30 9 32 0l6-44" fill="${W}"/><path d="M-19 28l3 24c2 9 30 9 32 0l3-24z" fill="${HB}"/><ellipse cx="0" cy="28" rx="19" ry="5.5" fill="#a9bcff"/>${li('M-22 8l6 44c2 9 30 9 32 0l6-44',6)}<ellipse cx="0" cy="8" rx="22" ry="7.5" fill="${W}" ${st()}/></g>`;
const neu=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${G}"/>`;
const zeiger=(d,k)=>`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}${k}" stroke="${W}" stroke-width="20"/><path d="${d}${k}" stroke="${I}" stroke-width="10"/></g>`;
const runter=(x,y,l)=>zeiger(`M${x} ${y}v${l}`,`M${x-14} ${y+l-14}l14 14 14-14`);
const haken=(x,y)=>`<circle cx="${x}" cy="${y}" r="16" fill="${G}" ${st(4)}/>${li(`M${x-7} ${y+1}l5 6 9-12`,4)}`;
const tischplatte=(x,b)=>`<rect x="${x}" width="${b}" height="276" fill="${K}"/><rect x="${x}" y="276" width="${b}" height="64" fill="${SAND}"/><path d="M${x} 276h${b}" stroke="${I}" stroke-width="6"/>${fl('M95 350v-32a20 20 0 0 1 20-20h70a20 20 0 0 1 20 20v32',B)}`;
const t=[
 [neu(150,159,94,92)+teller()+runter(150,16,46),'Ein Teller steht auf dem Tisch, vor dem Stuhl. Ein Pfeil zeigt auf den Teller.'],
 [neu(38,156,33,86)+teller()+gabel()+runter(38,16,44),'Die Gabel liegt links neben dem Teller. Ein Pfeil zeigt auf die Gabel.'],
 [neu(262,156,33,86)+teller()+gabel()+loeffel()+runter(262,16,44),'Der Löffel liegt rechts neben dem Teller. Ein Pfeil zeigt auf den Löffel.'],
 [neu(236,46,42,42)+teller()+gabel()+loeffel()+glas()+zeiger('M116 44h62','M164 30l14 14-14 14'),'Das Glas steht rechts oben neben dem Teller. Ein Pfeil zeigt auf das Glas.'],
 [teller()+gabel()+loeffel()+glas()+haken(150,253)+haken(38,253)+haken(262,253)+haken(188,46),'Alles ist da: Teller, Gabel, Löffel, Glas. Jedes Ding hat einen Haken.'],
];
export const tischQuer=t.map(([i,a])=>svg('-76 0 452 334',tischplatte(-76,452)+i,a));
const wand=(x,b)=>`<rect x="${x}" width="${b}" height="340" fill="${HB}"/><path d="M${x} 85h${b}M${x} 170h${b}M${x} 255h${b}M75 0v85M225 0v85M0 85v85M150 85v85M300 85v85M75 170v85M225 170v85M150 255v85" stroke="${W}" stroke-width="4"/>`;
const becken=`<path d="M-76 262h452v78H-76z" fill="${W}"/><path d="M-76 262h452" stroke="${I}" stroke-width="6"/>${fl('M40 262c4 40 40 54 110 54s106-14 110-54',H)}`;
const hahn=fl('M22 262v-138a44 44 0 0 1 44-44h54a34 34 0 0 1 34 34v18h-36v-10a6 6 0 0 0-6-6H70a12 12 0 0 0-12 12v134z',W);
const griff=(w)=>`<g transform="rotate(${w} 78 80)"><rect x="67" y="32" width="22" height="48" rx="10" fill="${K}" ${st()}/></g>`;
const wasser=`<path d="M124 135h24v140h-24z" fill="${B}"/><path d="M136 150v24M136 196v20M136 238v14" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`;
const hand=(x,y,w,s=1,spiegel=1)=>`<g transform="translate(${x} ${y}) rotate(${w}) scale(${s*spiegel} ${s})"><g fill="${HAUT}" ${st(6/s)}><path d="M-23 30h48l5 130h-58z"/><rect x="-32" y="-78" width="17" height="62" rx="8.5"/><rect x="-15" y="-88" width="17" height="72" rx="8.5"/><rect x="2" y="-84" width="17" height="68" rx="8.5"/><rect x="19" y="-68" width="16" height="52" rx="8"/><path d="M-30-24-50-44c-10-8-20 4-13 13l24 34"/><path d="M-32-30h66V18c0 22-12 32-32 32s-38-10-40-34z"/></g><path d="M-19 38h41l1 26h-43z" fill="${HAUT}"/><path d="M-28-34h59v14h-59z" fill="${HAUT}"/><path d="M-32 104h68l6 70h-80z" fill="${B}" ${st(6/s)}/></g>`;
const bl=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${W}" ${st(4)}/>`;
const dreh=(d,k)=>zeiger(d,k);
const h=[
 [neu(64,48,44,40)+hahn+griff(-38)+wasser+hand(196,208,-82,.86)+becken+dreh('M112 22c22 2 38 12 46 30','M142 44l16 9 9-16'),'Der Hahn ist auf. Wasser läuft über eine Hand.'],
 [neu(150,204,110,62)+hand(150,240,0,1.25)+`<rect x="84" y="170" width="132" height="70" rx="28" fill="${W}" ${st()}/>`+li('M114 194h72')+bl(74,176,12)+bl(226,160,16)+bl(232,228,11)+runter(150,14,60),'Eine Hand hält ein Stück Seife. Ein Pfeil zeigt auf die Seife.'],
 [hand(118,222,38,1.12)+hand(182,222,-38,1.12,-1)+bl(64,196,16)+bl(104,248,22)+bl(168,262,18)+bl(238,206,20)+zeiger('M70 126c36-32 100-32 136-4','M70 104v22h22M190 128l16-6-4-18')+`<circle cx="244" cy="54" r="40" fill="${G}" ${st()}/>`+text(244,69,'20',44,'middle'),'Zwei Hände voll Schaum reiben aneinander. Daneben steht die Zahl 20.'],
 [hahn+griff(-38)+wasser+hand(196,208,-82,.86)+bl(178,240,13)+bl(206,250,10)+bl(160,226,9)+becken+bl(180,288,12)+bl(150,298,9)+bl(116,290,11),'Das Wasser spült den Schaum von der Hand.'],
 [neu(78,52,46,42)+hahn+griff(0)+becken+dreh('M176 62c-8-22-24-32-44-34','M148 14l-16 14 13 16'),'Der Hahn ist zu. Es läuft kein Wasser mehr.'],
 [`<path d="M40 40h220" stroke="${I}" stroke-width="14" stroke-linecap="round"/><path d="M50 40h200v214H50z" fill="${W}" ${st()}/><path d="M54 82h192M54 100h192" stroke="${K}" stroke-width="8"/>`+hand(104,236,14,1.02,-1)+hand(200,236,-14,1.02),'Zwei Hände trocknen sich an einem Handtuch ab.'],
];
export const haende=h.map(([i,a])=>svg('0 0 300 340',wand(0,300)+i,a));
const stift=(x,y,w,s=1)=>bei(x,y,w,s,`${fl('M0 0l-15-34v-126h30v126z',K,6/s)}${fl('M-15-34h30L0 0z',C,6/s)}${fl('M-15-138h30v-24h-30z',W,6/s)}<path d="M0 0l-6-13h12z" fill="${I}"/>`);
const kraeftig=(x,y,w,s,inhalt)=>bei(x,y,w,s,inhalt.replace(/stroke-width="([\d.]+)"/g,(_,n)=>`stroke-width="${+(n/s).toFixed(2)}"`));
export const handy=(alt='')=>svg('0 0 400 300',`<rect x="26" y="50" width="348" height="196" rx="26" fill="${B}" ${st()}/><rect x="58" y="68" width="250" height="160" rx="4" fill="${K}" ${st(4)}/>${bei(66,32,0,.74,teller(176,156,82)+gabel(48,92))}<circle cx="341" cy="148" r="15" fill="${W}" ${st(4)}/>`,alt);
const handtuch=(f=K)=>`<rect x="10" width="148" height="166" rx="12" fill="${H}" ${st()}/>${fl('M0 16h142v166H12a12 12 0 0 1-12-12z',W)}<path d="M108 19v160M124 19v160" stroke="${f}" stroke-width="8"/>`;
const rechner=(x,y,b,h,inhalt)=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="16" fill="${B}" ${st()}/><rect x="${x+16}" y="${y+16}" width="${b-32}" height="${h-32}" fill="${C}" ${st(4)}/>${inhalt}${fl(`M${x-34} ${y+h}h${b+68}l-16 28a14 14 0 0 1-12 7H${x-6}a14 14 0 0 1-12-7z`,W)}<path d="M${x+b/2-34} ${y+h}h68l-7 12h-54z" fill="${I}"/>`;
const minibild=(i,f)=>`<rect width="62" height="46" fill="${f}" ${st(4)}/>${f===K?`<circle cx="31" cy="23" r="12" fill="${W}" ${st(3)}/>${i>0?li('M11 12v22',4):''}${i>1?li('M51 14v20',4):''}${i>2?`<circle cx="49" cy="9" r="4" fill="${W}" ${st(3)}/>`:''}`:''}`;
const a4=(o={})=>{const {farbe=K,gefuellt=4,bilder=gefuellt,n=4,kaesten=true}=o;return `<rect width="210" height="297" rx="3" fill="${W}" ${st(o.rand??5)}/>${li('M18 28h104',9)}${li('M18 46h174')}`+Array.from({length:n},(_,i)=>{const y=56+i*58,da=i<gefuellt;return `<circle cx="27" cy="${y+26}" r="11" fill="none" ${st(3)}/>${text(27,y+32,i+1,17,'middle')}<g transform="translate(46 ${y+3})">${i<bilder?minibild(i,Array.isArray(farbe)?farbe[i%farbe.length]:farbe):`<rect width="62" height="46" fill="none" ${st(3)} stroke-dasharray="6 7"/>`}</g>${da?li(`M120 ${y+17}h42M120 ${y+34}h28`):''}${kaesten?`<rect x="176" y="${y+17}" width="17" height="17" fill="none" ${st(3)}/>`:''}`;}).join('');};
const foto=(i)=>`<rect width="176" height="132" rx="3" fill="${W}" ${st(4)}/><svg x="10" y="10" width="156" height="112" viewBox="-76 0 452 324" preserveAspectRatio="xMidYMid slice">${tischplatte(-76,452)}${[teller(),teller()+gabel(),teller()+gabel()+loeffel()+glas()][i]}</svg>`;
export const arbeitstisch=()=>svg('0 0 640 400',bei(60,34,-3,.5,a4({rand:9}))+bei(196,26,2,.5,a4({farbe:HB,rand:9}))+bei(330,44,4,.72,foto(1))
 +`<path d="M0 336h640v64H0z" fill="${K}"/><path d="M0 336h640" ${st()}/>`
 +rechner(212,164,214,136,`<g>${li('M246 196h70M246 216h50M246 236h60',5)}<rect x="336" y="192" width="60" height="78" fill="${H}" ${st(4)}/></g>`)
 +fl('M58 334h84',W)+li('M100 332L70 226l84-62',8)+`<circle cx="70" cy="226" r="9" fill="${W}" ${st(5)}/>`+fl('M136 142l54 44-52 24-34-40z',B)
 +stift(506,330,-7,.66)+stift(524,330,1,.78)+stift(544,330,9,.7)+fl('M488 262h74l-8 73h-58z',W)+li('M494 286h62')
 +li('M604 292c22-2 22 30-4 30',6)+fl('M574 280h32v44a10 10 0 0 1-10 10h-12a10 10 0 0 1-10-10z',C));

// ---- Bilder für die Startseite
const quer = (inhalt) => svg('0 0 400 300', inhalt);
// Hand mit ausgestrecktem Zeigefinger. Sie tippt von rechts unten.
const tipphand = (x, y, w, s) => bei(x, y, w, s, `<path d="M-34 36c-36-6-66-22-88-38-12-10-24 6-14 18 24 28 52 44 82 54l-8 70h100V8c0-22-22-30-40-22-14-8-28-2-32 10z" fill="${HAUT}" ${st(5)}/>`);
const stern = (x, y, s, f = G) => bei(x, y, 0, s, fl('M0-50l15 31 34 5-25 24 6 34-30-16-30 16 6-34-25-24 34-5z', f, 6 / s));
const tasse = (x, y, s) => bei(x, y, 0, s, `${fl('M34 12h12a18 18 0 0 1 0 36H32', 'none', 6 / s)}${fl('M-38 0h76l-6 50a12 12 0 0 1-12 10h-40a12 12 0 0 1-12-10z', W, 6 / s)}`);
const seife = (x, y, s) => bei(x, y, 0, s, `<rect x="-42" y="-24" width="84" height="48" rx="20" fill="${R}" ${st(6 / s)}/>${li('M-20-4h40', 4 / s)}`);

const kaffee = quer(
  `<rect width="400" height="300" fill="${S}"/><rect y="244" width="400" height="56" fill="${SAND}"/><path d="M0 244h400" stroke="${I}" stroke-width="6"/>`
  + `<path d="M108 58a18 18 0 0 1 18-18h148a18 18 0 0 1 18 18v186H108z" fill="${B}" ${st()}/>`
  + `<path d="M108 112h122v104H108z" fill="${H}" ${st()}/><path d="M142 112h50v18h-50z" fill="${W}" ${st()}/>`
  + `<path d="M167 134v34" stroke="${I}" stroke-width="7" stroke-linecap="round"/><circle cx="262" cy="78" r="13" fill="${K}" ${st(4)}/>${li('M136 78h70')}`
  + tasse(164, 164, 0.8)
  + li('M330 206c-9-12 9-18 0-32M356 206c-9-12 9-18 0-32', 5) + tasse(340, 214, 0.5),
);
const eigene = quer(
  `<rect width="400" height="300" fill="${HB}"/>`
  + `<g transform="translate(10 6) scale(.95)"><rect x="26" y="50" width="348" height="196" rx="26" fill="${B}" ${st()}/><rect x="58" y="68" width="250" height="160" rx="4" fill="${K}" ${st(4)}/>${kraeftig(123, 78, 0, 0.76, handtuch(B))}<circle cx="341" cy="148" r="15" fill="${W}" ${st(4)}/></g>`,
);

const kachel = (y, f, inhalt) => `<rect x="132" y="${y}" width="136" height="62" rx="14" fill="${f}" ${st(4)}/>${inhalt}${li(`M206 ${y + 24}h42M206 ${y + 40}h26`)}`;
const waehlen = quer(
  `<rect x="112" y="16" width="176" height="330" rx="28" fill="${B}" ${st()}/><rect x="122" y="34" width="156" height="330" rx="12" fill="${C}" ${st(4)}/>`
  + kachel(50, W, seife(170, 81, 0.5)) + kachel(126, S, bei(170, 157, 0, 1, `<circle r="21" fill="${W}" ${st(4)}/><circle r="12" fill="none" ${st(3)}/>`)) + kachel(202, W, tasse(166, 220, 0.42))
  + tipphand(386, 200, 0, 1),
);
const vergleichen = quer(
  `<g transform="translate(-4 26) scale(.7)"><rect x="26" y="50" width="348" height="196" rx="26" fill="${B}" ${st(6 / 0.7)}/><rect x="58" y="68" width="250" height="160" rx="4" fill="${K}" ${st(4 / 0.7)}/>${kraeftig(66, 32, 0, 0.74, teller(176, 156, 82) + gabel(48, 92))}<circle cx="341" cy="148" r="15" fill="${W}" ${st(4 / 0.7)}/></g>`
  + bei(246, 122, 6, 1, `<rect width="128" height="124" rx="4" fill="${W}" ${st()}/><rect x="12" y="12" width="104" height="78" fill="${K}" ${st(4)}/>${kraeftig(14, 4, 0, 0.36, teller(160, 130, 84) + gabel(36, 66))}`)
  + zeiger('M284 84h84', 'M300 68l-16 16 16 16M352 68l16 16-16 16'),
);
const sticker = quer(
  `<circle cx="200" cy="152" r="112" fill="${W}" ${st()}/><circle cx="200" cy="152" r="94" fill="${H}" ${st(4)}/>${stern(200, 156, 1.35)}`
  + stern(62, 74, 0.42, W) + stern(346, 230, 0.42, W) + stern(338, 58, 0.3, R) + stern(66, 236, 0.3, R),
);

const kleber = svg('-4 16 62 158', `<rect x="6" y="20" width="42" height="30" fill="${W}" ${st()}/><rect y="44" width="54" height="126" rx="8" fill="${K}" ${st()}/><rect y="78" width="54" height="54" fill="${W}" ${st(4)}/>`);

export const bilder = {
  kleber,
  haende: svg('-76 0 452 339', wand(-76, 452) + h[2][0]),
  tisch: tischQuer[4],
  kaffee,
  eigene,
  waehlen,
  vergleichen,
  sticker,
  arbeitstisch: arbeitstisch(),
};

// ---- Kleine Zeichen, 48 mal 48
const zeichen48 = (inhalt) => svg('0 0 48 48', inhalt);
export const zeichen = {
  ohneWolke: zeichen48(`${fl('M14 37a9 9 0 0 1-1-18 12 12 0 0 1 23-1 9.500 9.500 0 0 1 0 19z', HB, 3.5)}<path d="M7 7l34 34" stroke="${W}" stroke-width="9"/><path d="M7 7l34 34" stroke="${K}" stroke-width="4.500" stroke-linecap="round"/>`),
  vorlesen: zeichen48(fl('M5 18h8l12-10v32L13 30H5z', B, 3.5) + li('M32 17a10 10 0 0 1 0 14M38 11a18 18 0 0 1 0 26', 3.5)),
  knopf: zeichen48(`<rect x="4" y="11" width="40" height="26" rx="13" fill="${G}" ${st(3.5)}/>${li('M17 24l5 5 9-10', 3.5)}`),
  gratis: zeichen48(fl('M5 24L24 5h17a2 2 0 0 1 2 2v17L24 43z', S, 3.5) + `<circle cx="34" cy="14" r="3.500" fill="${W}" ${st(3)}/>`),
  haus: zeichen48(fl('M6 22L24 7l18 15v21H6z', HB, 3.5) + fl('M19 43V29h10v14z', K, 3.5)),
  gruppe: zeichen48(`<circle cx="33" cy="15" r="6.500" fill="${W}" ${st(3.5)}/>${fl('M22 41c0-11 4-15 11-15s11 4 11 15z', HB, 3.5)}<circle cx="16" cy="17" r="7.500" fill="${W}" ${st(3.5)}/>${fl('M4 42c0-11 4-14 12-14s12 3 12 14z', K, 3.5)}`),
};
