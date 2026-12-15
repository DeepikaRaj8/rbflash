// ---- Add or edit categories here ----
const A = (s, e) => Array.from({length: e.charCodeAt(0) - s.charCodeAt(0) + 1}, (_, i) => String.fromCharCode(s.charCodeAt(0) + i));
const SHAPES = {
  Circle:'<circle cx="50" cy="50" r="42"/>',
  Square:'<rect x="10" y="10" width="80" height="80"/>',
  Triangle:'<polygon points="50,8 94,90 6,90"/>',
  Rectangle:'<rect x="4" y="25" width="92" height="50"/>',
  Star:'<polygon points="50,5 61,38 96,38 68,58 78,92 50,71 22,92 32,58 4,38 39,38"/>',
  Heart:'<path d="M50 90 C10 60 5 30 25 18 C38 10 48 18 50 28 C52 18 62 10 75 18 C95 30 90 60 50 90Z"/>',
  Oval:'<ellipse cx="50" cy="50" rx="46" ry="30"/>',
  Diamond:'<polygon points="50,4 92,50 50,96 8,50"/>',
  Pentagon:'<polygon points="50,6 94,38 77,92 23,92 6,38"/>',
  Hexagon:'<polygon points="25,8 75,8 98,50 75,92 25,92 2,50"/>',
  Octagon:'<polygon points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30"/>',
  Crescent:'<mask id="cm"><rect width="100" height="100" fill="#fff"/><circle cx="68" cy="38" r="34" fill="#000"/></mask><circle cx="50" cy="50" r="44" mask="url(#cm)"/>',
  Cross:'<polygon points="38,6 62,6 62,38 94,38 94,62 62,62 62,94 38,94 38,62 6,62 6,38 38,38"/>',
  Arrow:'<polygon points="6,38 58,38 58,16 94,50 58,84 58,62 6,62"/>',
  Trapezoid:'<polygon points="28,20 72,20 96,80 4,80"/>',
  Parallelogram:'<polygon points="26,22 96,22 74,78 4,78"/>',
  Semicircle:'<path d="M6 70 A44 44 0 0 1 94 70 Z"/>',
  Ring:'<circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" stroke-width="22"/>'
};
const COLOR_CARDS = [
  {name:'Red',hex:'#E03131'},{name:'Blue',hex:'#1C7ED6'},{name:'Yellow',hex:'#FFD43B'},
  {name:'Green',hex:'#2F9E44'},{name:'Orange',hex:'#F76707'},{name:'Purple',hex:'#7048E8'},
  {name:'Pink',hex:'#F783AC'},{name:'Brown',hex:'#8B5A2B'},{name:'Black',hex:'#212529'},{name:'White',hex:'#FFFFFF'}
];
const ANIMALS = [
  ['Dog','\u{1F436}'],['Cat','\u{1F431}'],['Cow','\u{1F42E}'],['Pig','\u{1F437}'],['Horse','\u{1F434}'],
  ['Sheep','\u{1F411}'],['Duck','\u{1F986}'],['Chicken','\u{1F414}'],['Rabbit','\u{1F430}'],['Lion','\u{1F981}'],
  ['Tiger','\u{1F42F}'],['Elephant','\u{1F418}'],['Monkey','\u{1F435}'],['Giraffe','\u{1F992}'],['Zebra','\u{1F993}'],
  ['Bear','\u{1F43B}'],['Fish','\u{1F41F}'],['Frog','\u{1F438}'],['Butterfly','\u{1F98B}'],['Turtle','\u{1F422}']
].map(([name, emoji]) => ({name, emoji}));
const E = list => list.map(([name, emoji]) => ({name, emoji}));
const FRUITS = E([['Apple','🍎'],['Banana','🍌'],['Orange','🍊'],['Grapes','🍇'],['Strawberry','🍓'],['Watermelon','🍉'],['Mango','🥭'],['Pineapple','🍍'],['Cherry','🍒'],['Peach','🍑'],['Pear','🍐'],['Lemon','🍋'],['Coconut','🥥'],['Kiwi','🥝'],['Melon','🍈']]);
const VEGETABLES = E([['Carrot','🥕'],['Tomato','🍅'],['Potato','🥔'],['Corn','🌽'],['Broccoli','🥦'],['Cucumber','🥒'],['Eggplant','🍆'],['Onion','🧅'],['Garlic','🧄'],['Chili Pepper','🌶️'],['Pumpkin','🎃'],['Mushroom','🍄'],['Lettuce','🥬'],['Sweet Potato','🍠'],['Peanut','🥜']]);
const VEHICLES = E([['Car','🚗'],['Bus','🚌'],['Truck','🚚'],['Train','🚆'],['Airplane','✈️'],['Helicopter','🚁'],['Bicycle','🚲'],['Motorcycle','🏍️'],['Boat','⛵'],['Ship','🚢'],['Ambulance','🚑'],['Fire Truck','🚒'],['Police Car','🚓'],['Taxi','🚕'],['Tractor','🚜'],['Rocket','🚀'],['Scooter','🛵'],['Auto Rickshaw','🛺'],['Van','🚐'],['Metro','🚇']]);
// Tamil versions reuse the same pictures (and photo files); `en` keeps the English name for the photo filename
const TA = (list, names) => list.map((x, i) => ({...x, en: x.name, name: names[i]}));
const FRUITS_TA = TA(FRUITS, ['ஆப்பிள்','வாழைப்பழம்','ஆரஞ்சு','திராட்சை','ஸ்ட்ராபெர்ரி','தர்பூசணி','மாம்பழம்','அன்னாசி','செர்ரி','பீச்','பேரிக்காய்','எலுமிச்சை','தேங்காய்','கிவி','முலாம்பழம்']);
const VEG_TA = TA(VEGETABLES, ['கேரட்','தக்காளி','உருளைக்கிழங்கு','சோளம்','ப்ரோக்கோலி','வெள்ளரிக்காய்','கத்திரிக்காய்','வெங்காயம்','பூண்டு','மிளகாய்','பூசணிக்காய்','காளான்','சாலட் கீரை','சர்க்கரைவள்ளிக்கிழங்கு','வேர்க்கடலை']);
const VEHICLES_TA = TA(VEHICLES, ['மகிழுந்து','பேருந்து','சரக்குந்து','தொடர்வண்டி','வானூர்தி','உலங்கு வானூர்தி','மிதிவண்டி','உந்துருளி','படகு','கப்பல்','அவசர ஊர்தி','தீயணைப்பு வண்டி','காவல் ஊர்தி','வாடகை மகிழுந்து','உழவு இயந்திரம்','விண்கலம்','இருசக்கர வாகனம்','தானி','சிற்றுந்து','சுரங்கத் தொடர்வண்டி']);
const OCCUPATIONS = E([['Doctor','👨‍⚕️'],['Nurse','👩‍⚕️'],['Dentist','🧑‍⚕️🦷'],['Teacher','🧑‍🏫'],['Police Officer','👮'],['Firefighter','🧑‍🚒'],['Farmer','🧑‍🌾'],['Chef','🧑‍🍳'],['Pilot','🧑‍✈️'],['Bus Driver','🧑🚌'],['Mechanic','🧑‍🔧'],['Carpenter','👷🔨'],['Tailor','🧑🧵'],['Scientist','🧑‍🔬'],['Artist','🧑‍🎨'],['Singer','🧑‍🎤'],['Astronaut','🧑‍🚀'],['Postman','🧑📮'],['Fisherman','🧑🎣'],['Shopkeeper','🧑🏪']]);
const OCCUPATIONS_TA = TA(OCCUPATIONS, ['மருத்துவர்','செவிலியர்','பல் மருத்துவர்','ஆசிரியர்','காவலர்','தீயணைப்பு வீரர்','விவசாயி','சமையல்காரர்','விமானி','பேருந்து ஓட்டுநர்','மெக்கானிக்','தச்சர்','தையல்காரர்','விஞ்ஞானி','ஓவியர்','பாடகர்','விண்வெளி வீரர்','தபால்காரர்','மீனவர்','கடைக்காரர்']);
const PLANETS = [
  {name:'Mercury', c:['#d9d5d0','#8a847d'], r:2.4},
  {name:'Venus',   c:['#f8dfa8','#c8924a'], r:3.6},
  {name:'Earth',   c:['#7cc4ff','#1d5fbf'], r:3.8},
  {name:'Mars',    c:['#ff9a76','#a8381a'], r:3},
  {name:'Jupiter', c:['#f3d6b0','#b78358'], r:8},
  {name:'Saturn',  c:['#f7e6b5','#c9a55a'], r:7},
  {name:'Uranus',  c:['#c6f6f2','#5cc0c4'], r:5},
  {name:'Neptune', c:['#7f9bff','#2b3bb8'], r:5},
  {name:'Pluto',   c:['#e8d5c0','#9c7a5e'], r:1.8}
];
const PLANET_DY = [-22, 24, -28, 28, -30, 26, -24, 20, -26]; // how far above/below the middle line each planet sits
// Opposites: [word, emoji, opposite word, opposite emoji]
const OPPOSITES = [
  ['Day','☀️','Night','🌙'],['Big','🐘','Small','🐭'],['Hot','🔥','Cold','❄️'],['Up','⬆️','Down','⬇️'],
  ['Happy','😊','Sad','😢'],['Open','🔓','Closed','🔒'],['Fast','🐇','Slow','🐢'],['Tall','🦒','Short','🐹'],
  ['Wet','💧','Dry','🏜️'],['Heavy','🏋️','Light','🎈'],['Hard','🧱','Soft','🧸'],['Old','👵','Young','👶'],
  ['Awake','😃','Asleep','😴'],['Sweet','🍬','Sour','🍋']
];
const BODY = E([['Eye','👁️'],['Ear','👂'],['Nose','👃'],['Mouth','👄'],['Tongue','👅'],['Tooth','🦷'],['Hand','✋'],['Arm','💪'],['Leg','🦵'],['Foot','🦶'],['Brain','🧠'],['Bone','🦴'],['Heart','❤️']]);
const FAMILY = E([['Mother','👩'],['Father','👨'],['Brother','👦'],['Sister','👧'],['Grandmother','👵'],['Grandfather','👴'],['Baby','👶'],['Family','👨‍👩‍👧‍👦']]);
const FEELINGS = E([['Happy','😊'],['Sad','😢'],['Angry','😠'],['Scared','😨'],['Surprised','😲'],['Sleepy','😴'],['Excited','🤩'],['Laughing','😂'],['Crying','😭'],['Sick','🤒'],['Loved','🥰'],['Silly','🤪']]);
const BIRDS = E([['Parrot','🦜'],['Peacock','🦚'],['Owl','🦉'],['Eagle','🦅'],['Penguin','🐧'],['Swan','🦢'],['Flamingo','🦩'],['Sparrow','🐦'],['Rooster','🐓'],['Turkey','🦃'],['Dove','🕊️']]);
const INSECTS = E([['Butterfly','🦋'],['Bee','🐝'],['Ant','🐜'],['Ladybug','🐞'],['Caterpillar','🐛'],['Spider','🕷️'],['Snail','🐌'],['Cricket','🦗'],['Mosquito','🦟'],['Scorpion','🦂']]);
const CATEGORIES = [
  {id:'caps',   title:'Capital Letters', icon:'A', type:'text',  items:A('A','Z')},
  {id:'tamil-uyir', title:'Tamil Uyir (உயிர்)', icon:'அ', type:'text', cls:'tamil', lang:'ta-IN', items:['அ','ஆ','இ','ஈ','உ','ஊ','எ','ஏ','ஐ','ஒ','ஓ','ஔ']},
  {id:'small',  title:'Small Letters',   icon:'a', type:'text',  items:A('a','z')},
  {id:'numbers',title:'Numbers',         icon:'7', type:'num',   items:Array.from({length:20},(_, i)=>i+1)},
  {id:'shapes', title:'Shapes',          icon:'\u25B2', type:'shape', items:Object.keys(SHAPES)},
  {id:'months', title:'Months',          icon:'Jan', type:'word', items:['January','February','March','April','May','June','July','August','September','October','November','December']},
  {id:'days',   title:'Days of the Week', icon:'Mon', type:'word', items:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']},
  {id:'animals',title:'Animals',          icon:'\u{1F436}', type:'animal', items:ANIMALS},
  {id:'match', title:'Shadow Match', icon:'🐘', type:'match', items:[]},
  {id:'fruits', title:'Fruits',           icon:'🍎', type:'animal', items:FRUITS},
  {id:'veggies',title:'Vegetables',       icon:'🥕', type:'animal', items:VEGETABLES},
  {id:'vehicles',title:'Vehicles',        icon:'🚗', type:'animal', items:VEHICLES},
  {id:'occupations', title:'Occupations', icon:'🧑‍🏫', type:'animal', items:OCCUPATIONS},
  {id:'tamil-months', title:'Tamil Months (தமிழ் மாதம்)', icon:'தை', type:'word', cls:'tamil', lang:'ta-IN', items:['சித்திரை','வைகாசி','ஆனி','ஆடி','ஆவணி','புரட்டாசி','ஐப்பசி','கார்த்திகை','மார்கழி','தை','மாசி','பங்குனி']},
  {id:'days-ta', title:'Days in Tamil (கிழமைகள்)', icon:'திங்', type:'word', cls:'tamil', lang:'ta-IN', items:['திங்கள்','செவ்வாய்','புதன்','வியாழன்','வெள்ளி','சனி','ஞாயிறு']},
  {id:'fruits-ta', imgDir:'fruits', title:'Fruits in Tamil (பழங்கள்)', icon:'🍎', type:'animal', cls:'tamil', lang:'ta-IN', items:FRUITS_TA},
  {id:'veggies-ta', imgDir:'veggies', title:'Vegetables in Tamil (காய்கறிகள்)', icon:'🥕', type:'animal', cls:'tamil', lang:'ta-IN', items:VEG_TA},
  {id:'vehicles-ta', imgDir:'vehicles', title:'Vehicles in Tamil (வாகனங்கள்)', icon:'🚗', type:'animal', cls:'tamil', lang:'ta-IN', items:VEHICLES_TA},
  {id:'occupations-ta', imgDir:'occupations', title:'Occupations in Tamil (தொழில்கள்)', icon:'🧑‍🏫', type:'animal', cls:'tamil', lang:'ta-IN', items:OCCUPATIONS_TA},
  {id:'solar', title:'Solar System', icon:'🪐', type:'solar', items:PLANETS},
  {id:'opposites', title:'Opposites', icon:'☀️🌙', type:'opp', items:OPPOSITES},
  {id:'dots', title:'Dot Cards', icon:'🔴', type:'dots', items:Array.from({length:100}, (_, i) => i + 1)},
  {id:'memory', title:'Memory Game', icon:'🃏', type:'memory', items:[2,3,4,5,6]},
  {id:'trace-caps', title:'Trace ABC', icon:'✏️', type:'trace', items:A('A','Z')},
  {id:'trace-small', title:'Trace abc', icon:'✏️', type:'trace', items:A('a','z')},
  {id:'trace-num', title:'Trace 123', icon:'✏️', type:'trace', items:Array.from({length:10}, (_, i) => String(i + 1))},
  {id:'trace-tamil', title:'Trace Tamil (உயிர்)', icon:'✏️', type:'trace', cls:'tamil', lang:'ta-IN', items:['அ','ஆ','இ','ஈ','உ','ஊ','எ','ஏ','ஐ','ஒ','ஓ','ஔ']},
  {id:'body', title:'Body Parts', icon:'✋', type:'animal', items:BODY},
  {id:'family', title:'Family', icon:'👨‍👩‍👧', type:'animal', items:FAMILY},
  {id:'feelings', title:'Feelings', icon:'😊', type:'animal', items:FEELINGS},
  {id:'birds', title:'Birds', icon:'🦜', type:'animal', items:BIRDS},
  {id:'insects', title:'Insects & Bugs', icon:'🐝', type:'animal', items:INSECTS},
  {id:'odd', title:'Odd One Out', icon:'🧐', type:'odd', make:makeOdd, items:[]},
  {id:'count', title:'Count & Tap', icon:'🔢', type:'count', make:makeCount, items:[]},
  {id:'flash', title:'Flash & Hide', icon:'👀', type:'flash', make:makeFlash, items:[]},
  {id:'maze', title:'Maze', icon:'🐭', type:'maze', make:makeMaze, items:[]},
  {id:'puzzle', title:'Puzzle', icon:'🧩', type:'puzzle', make:makePuzzle, items:[]},
  {id:'sort', title:'Sorting', icon:'🧺', type:'sort', make:makeSort, items:[]},
  {id:'pattern', title:'What Comes Next?', icon:'🔴🔵', type:'pattern', make:makePattern, items:[]},
  {id:'connect', title:'Connect the Dots', icon:'⭐', type:'connect', make:makeConnect, items:[]},
  {id:'moreless', title:'More or Less', icon:'⚖️', type:'moreless', make:makeMoreLess, items:[]},
  {id:'dotflash', title:'Dot Flash', icon:'⚡', type:'dotflash', make:makeDotFlash, items:[]},
  {id:'curvy', title:'Curvy Maze', icon:'🌀', type:'curvy', make:makeCurvy, items:[]},
  {id:'colors', title:'Colors',          icon:'\u25A0', type:'color', items:COLOR_CARDS}
];
const COLORS = ['#FFD6A5','#FFADAD','#FDFFB6','#CAFFBF','#9BF6FF','#A0C4FF','#BDB2FF','#FFC6FF'];

// ---- State ----
const $ = id => document.getElementById(id);
const opts = {sound:true, shuffle:false, auto:false, speed:2};
try { Object.assign(opts, JSON.parse(localStorage.getItem('fc-opts')) || {}); } catch (e) {}
let cat, deck = [], idx = 0, timer = null;

function show(v){ ['home','player','done'].forEach(n => $(n).classList.toggle('hidden', n !== v)); }
function saveOpts(){ try { localStorage.setItem('fc-opts', JSON.stringify(opts)); } catch (e) {} }

// ---- Home ----
CATEGORIES.forEach((c, i) => {
  const b = document.createElement('button');
  b.className = 'tile'; b.style.background = COLORS[i % COLORS.length];
  b.innerHTML = `<b>${c.icon}</b>${c.title}`;
  b.onclick = () => start(c);
  $('tiles').appendChild(b);
});
[['optSound','sound'],['optShuffle','shuffle'],['optAuto','auto']].forEach(([id, k]) => {
  const b = $(id); b.setAttribute('aria-pressed', opts[k]);
  b.onclick = () => { opts[k] = !opts[k]; b.setAttribute('aria-pressed', opts[k]); saveOpts(); };
});

const spd = $('optSpeed'), SPEEDS = [.5, 1, 2, 3];
const showSpd = () => { spd.textContent = 'Speed: ' + opts.speed + 's'; };
showSpd(); spd.onclick = () => { opts.speed = SPEEDS[(SPEEDS.indexOf(opts.speed) + 1) % SPEEDS.length]; showSpd(); saveOpts(); };
// ---- Player ----
// Solar system: half sun at the left edge, planets on arcs around it; the current planet is drawn big with its name
function planetBody(p, R, i){
  const clip = `clip-path="url(#c${i})"`;
  let s = `<circle r="${R}" fill="url(#g${i})"/>`;
  if (p.name === 'Earth') s += `<g ${clip}><ellipse cx="${-.3*R}" cy="${-.15*R}" rx="${.35*R}" ry="${.25*R}" fill="#4caf50"/><ellipse cx="${.35*R}" cy="${.3*R}" rx="${.28*R}" ry="${.2*R}" fill="#4caf50"/><ellipse cx="${.1*R}" cy="${-.7*R}" rx="${.25*R}" ry="${.12*R}" fill="#fff" opacity=".8"/></g>`;
  if (p.name === 'Jupiter') s += `<g ${clip}>${[-.5,-.15,.25,.6].map(y => `<rect x="${-R}" y="${y*R}" width="${2*R}" height="${.14*R}" fill="#9a5f3a" opacity=".45"/>`).join('')}<ellipse cx="${.3*R}" cy="${.4*R}" rx="${.22*R}" ry="${.12*R}" fill="#c0542f" opacity=".8"/></g>`;
  if (p.name === 'Saturn') {
    const ring = `stroke="#d8bf86" stroke-width="${.22*R}" fill="none" transform="rotate(-18)"`;
    s = `<ellipse rx="${1.7*R}" ry="${.5*R}" ${ring}/>` + s + `<path d="M${-1.7*R} 0 A${1.7*R} ${.5*R} 0 0 0 ${1.7*R} 0" ${ring}/>`;
  }
  return s;
}
function solarSVG(cur){
  const W = Math.max(120, 100 * innerWidth / innerHeight), x0 = 46, x1 = W - 30;
  let defs = '', orbits = '', bodies = '', label = '', stars = '', top = '';
  for (let k = 0; k < 60; k++) stars += `<circle cx="${(k * 37.7) % W}" cy="${(k * 53.3) % 100}" r="${.2 + ((k * 7) % 5) * .08}" fill="#fff" opacity=".7"/>`;
  PLANETS.forEach((p, i) => {
    const on = p.name === cur.name, R = on ? 14 : p.r;
    const x = x0 + i * (x1 - x0) / (PLANETS.length - 1), dy = PLANET_DY[i], y = 50 + dy, rr = Math.hypot(x, dy);
    defs += `<radialGradient id="g${i}" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="${p.c[0]}"/><stop offset="1" stop-color="${p.c[1]}"/></radialGradient><clipPath id="c${i}"><circle r="${R}"/></clipPath>`;
    orbits += `<path d="M0 ${50 - rr} A${rr} ${rr} 0 0 1 0 ${50 + rr}" fill="none" stroke="#fff" stroke-opacity="${on ? .5 : .22}" stroke-width=".3"/>`;
    const g = `<g transform="translate(${x} ${y})"><g class="${on ? 'big' : ''}">${planetBody(p, R, i)}</g></g>`;
    if (on) top = g; else bodies += g;
    if (on) label = `<text x="${x}" y="${dy < 0 ? y + R + 9 : y - R - 3}">${p.name}</text>`;
  });
  return `<svg class="solar" viewBox="0 0 ${W} 100" preserveAspectRatio="xMinYMid meet" role="img" aria-label="${cur.name}"><defs>${defs}<radialGradient id="sun"><stop offset="0" stop-color="#fff3a6"/><stop offset="1" stop-color="#ff9f1c"/></radialGradient><clipPath id="vp"><rect width="${W}" height="100"/></clipPath></defs><g clip-path="url(#vp)">${stars}${orbits}<circle cx="0" cy="50" r="31" fill="#ffb703" opacity=".18"/><circle cx="0" cy="50" r="24" fill="url(#sun)"/>${bodies}${top}${label}</g></svg>`;
}
const FIXED = ['match', 'memory', 'odd', 'count', 'flash', 'maze', 'puzzle', 'sort', 'pattern', 'connect', 'moreless', 'dotflash', 'curvy'], NOZONE = [...FIXED, 'trace'], SILENT = FIXED;
function winNext(ms){ const token = deck, at = idx; setTimeout(() => { if (deck === token && idx === at && !$('player').classList.contains('hidden')) next(); }, ms || 1200); }
const wrong = b => { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); };
// Odd one out: 3 from one group + 1 from another
function makeOdd(){
  const grp = [ANIMALS.filter(x => !['Butterfly','Duck','Chicken'].includes(x.name)), FRUITS, VEGETABLES.filter(x => x.name !== 'Tomato'), VEHICLES, BIRDS, INSECTS];
  return Array.from({length: 10}, () => { const [a, b] = shuffled(grp); return shuffled([...shuffled(a).slice(0, 3).map(x => ({...x, odd: false})), {...shuffled(b)[0], odd: true}]); });
}
function buildOdd(el, items){
  el.innerHTML = `<div class="ogrid">${items.map(a => `<button class="oc"><div class="emo">${a.emoji}</div></button>`).join('')}</div>`;
  let done = false;
  el.querySelectorAll('.oc').forEach((b, i) => b.onclick = () => {
    if (done) return; speak(items[i].name);
    if (items[i].odd) { done = true; b.classList.add('ok'); winNext(1500); } else wrong(b);
  });
}
// Count and tap
function makeCount(){
  const pool = [...FRUITS, ...ANIMALS], all = [1,2,3,4,5,6,7,8,9,10];
  return shuffled(all).map(n => ({n, e: shuffled(pool)[0].emoji, opts: shuffled([n, ...shuffled(all.filter(x => x !== n)).slice(0, 2)])}));
}
function buildCount(el, r){
  const sz = r.n <= 3 ? 'min(20vh,24vw)' : r.n <= 6 ? 'min(15vh,18vw)' : 'min(11vh,14vw)';
  el.innerHTML = `<div class="cobj" style="font-size:${sz}">${`<span>${r.e}</span>`.repeat(r.n)}</div><div class="crow">${r.opts.map(o => `<button class="cb">${o}</button>`).join('')}</div>`;
  let done = false;
  el.querySelectorAll('.cb').forEach((b, i) => b.onclick = () => {
    if (done) return;
    if (r.opts[i] === r.n) { done = true; b.classList.add('ok'); speak(String(r.n)); winNext(1400); } else wrong(b);
  });
}
// Maze: drag the animal through the corridors to its treat (5 rounds, bigger each time)
function makeMaze(){
  const D = {N: [0, -1, 'S'], E: [1, 0, 'W'], S: [0, 1, 'N'], W: [-1, 0, 'E']};
  const W = [['🐭','🧀','mouse'], ['🐶','🦴','dog'], ['🐝','🌻','bee'], ['🐰','🥕','rabbit'], ['🐵','🍌','monkey'], ['🐻','🍯','bear'], ['🐱','🐟','cat'], ['🐿️','🌰','squirrel'], ['🐢','🥬','turtle'], ['🐘','🍉','elephant']];
  return [3, 3, 4, 4, 5, 5, 6, 6, 7, 8].map((n, i) => {
    const cells = Array.from({length: n}, () => Array.from({length: n}, () => ({N: 1, E: 1, S: 1, W: 1, v: 0}))), list = [[0, 0]], p = i / 9 * .7;
    cells[0][0].v = 1;
    // early mazes: long winding paths; later mazes mix in random picks, giving more branches and dead ends
    while (list.length) {
      const at = Math.random() < p ? Math.floor(Math.random() * list.length) : list.length - 1, [x, y] = list[at];
      const ok = shuffled(Object.keys(D)).filter(k => { const nx = x + D[k][0], ny = y + D[k][1]; return nx >= 0 && ny >= 0 && nx < n && ny < n && !cells[ny][nx].v; });
      if (!ok.length) { list.splice(at, 1); continue; }
      const k = ok[0], nx = x + D[k][0], ny = y + D[k][1];
      cells[y][x][k] = 0; cells[ny][nx][D[k][2]] = 0; cells[ny][nx].v = 1; list.push([nx, ny]);
    }
    return {n, cells, hero: W[i][0], goal: W[i][1], name: W[i][2]};
  });
}
function mazeSVG(m){
  const n = m.n, C = 20, S = n * C; let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const c = m.cells[y][x], X = x * C, Y = y * C;
    if (c.N) d += `M${X} ${Y}H${X + C}`; if (c.W) d += `M${X} ${Y}V${Y + C}`;
    if (y === n - 1 && c.S) d += `M${X} ${Y + C}H${X + C}`; if (x === n - 1 && c.E) d += `M${X + C} ${Y}V${Y + C}`;
  }
  return `<svg class="mz" viewBox="-2 -2 ${S + 4} ${S + 4}"><path d="${d}" fill="none" stroke="#2B2B3A" stroke-width="2.2" stroke-linecap="round"/><polyline class="trail" fill="none" stroke="#FF922B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".7" points="${C / 2},${C / 2}"/><text class="goal" x="${S - C / 2}" y="${S - C / 2}">${m.goal}</text><text class="hero" x="${C / 2}" y="${C / 2}">${m.hero}</text></svg>`;
}
function buildMaze(el, m){
  el.innerHTML = mazeSVG(m);
  const svg = el.querySelector('svg'), hero = svg.querySelector('.hero'), trail = svg.querySelector('.trail'), n = m.n, C = 20, S = n * C;
  const D = {E: [1, 0], W: [-1, 0], S: [0, 1], N: [0, -1]};
  let px = 0, py = 0, path = [[0, 0]], down = false, won = false;
  const show = () => { hero.setAttribute('x', px * C + C / 2); hero.setAttribute('y', py * C + C / 2); trail.setAttribute('points', path.map(p => `${p[0] * C + C / 2},${p[1] * C + C / 2}`).join(' ')); };
  const go = e => {
    if (won) return;
    const r = svg.getBoundingClientRect(), cx = Math.floor(((e.clientX - r.left) / r.width * (S + 4) - 2) / C), cy = Math.floor(((e.clientY - r.top) / r.height * (S + 4) - 2) / C);
    if (cx < 0 || cy < 0 || cx >= n || cy >= n) return;
    for (let g = 0; g < 8 && (px !== cx || py !== cy); g++) {
      const dx = cx - px, dy = cy - py, k = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'E' : 'W') : (dy > 0 ? 'S' : 'N');
      if (m.cells[py][px][k]) { wrong(svg); break; }
      px += D[k][0]; py += D[k][1];
      const q = path[path.length - 2];
      if (q && q[0] === px && q[1] === py) path.pop(); else path.push([px, py]);
    }
    show();
    if (px === n - 1 && py === n - 1) { won = true; svg.classList.add('won'); speak(m.name); winNext(1500); }
  };
  svg.onpointerdown = e => { down = true; svg.setPointerCapture(e.pointerId); go(e); };
  svg.onpointermove = e => { if (down) go(e); };
  svg.onpointerup = svg.onpointercancel = () => { down = false; };
}
// Curvy maze: a round maze with curved walls. Start at the outside edge, reach the middle (10 levels, 3 to 8 rings)
function makeCurvy(){
  const PAIRS = [['🐞','🍎','ladybug'], ['🐸','🦋','frog'], ['🐥','🌽','chick'], ['🐷','🥔','pig'], ['🦒','🍃','giraffe'], ['🐼','🎋','panda'], ['🐨','🌿','koala'], ['🦊','🍇','fox'], ['🐴','🥕','horse'], ['🐑','🌱','sheep']];
  return [3, 3, 4, 4, 5, 5, 6, 6, 7, 8].map((R, lv) => {
    const n = [1, 6]; for (let r = 2; r < R; r++) n.push(n[r - 1] * (2 * Math.PI * (r + .5) / n[r - 1] >= 1.5 ? 2 : 1));
    const off = [], rc = []; let tot = 0;
    n.forEach((k, r) => { off[r] = tot; tot += k; for (let c = 0; c < k; c++) rc.push([r, c]); });
    const nb = Array.from({length: tot}, () => []), add = (a, b) => { if (a !== b && !nb[a].includes(b)) { nb[a].push(b); nb[b].push(a); } };
    for (let r = 1; r < R; r++) for (let c = 0; c < n[r]; c++) { add(off[r] + c, off[r] + (c + 1) % n[r]); add(off[r] + c, off[r - 1] + Math.floor(c * n[r - 1] / n[r])); }
    // Grow passages from the middle, preferring to run ALONG a ring (so routes wind around the circle).
    // Make many candidate mazes and keep the one whose route from the outside to the middle goes furthest around.
    const start = off[R - 1] + Math.floor(n[R - 1] / 2), p = lv / 9 * .35, q = .88 - lv / 9 * .13;
    let link, best = -1;
    for (let tries = 0; tries < 40; tries++) {
      const L = Array.from({length: tot}, () => new Set()), seen = new Set([0]), list = [0];
      while (list.length) {
        const at = Math.random() < p ? Math.floor(Math.random() * list.length) : list.length - 1, id = list[at], ok = nb[id].filter(x => !seen.has(x));
        if (!ok.length) { list.splice(at, 1); continue; }
        const same = ok.filter(x => rc[x][0] === rc[id][0]), pool = same.length && Math.random() < q ? same : ok, x = pool[Math.floor(Math.random() * pool.length)];
        L[id].add(x); L[x].add(id); seen.add(x); list.push(x);
      }
      const prev = new Map([[start, null]]), qu = [start];
      while (qu.length) { const a = qu.shift(); for (const b of L[a]) if (!prev.has(b)) { prev.set(b, a); qu.push(b); } }
      let s = 0; for (let x = 0; x !== start; x = prev.get(x)) { const y = prev.get(x); if (rc[x][0] === rc[y][0]) s += 1 / n[rc[x][0]]; }
      if (s > best) { best = s; link = L; }
    }
    const w = PAIRS[lv];
    return {R, n, off, rc, nb, link, start, hero: w[0], goal: w[1], name: w[2]};
  });
}
function curvyPos(m, id){
  const [r, c] = m.rc[id], H = 90 / m.R, a = 2 * Math.PI * (c + .5) / m.n[r];
  return r ? [+((r + .5) * H * Math.sin(a)).toFixed(1), +(-(r + .5) * H * Math.cos(a)).toFixed(1)] : [0, 0];
}
function curvySVG(m){
  const {R, n} = m, H = 90 / R, P = (a, r) => [(r * Math.sin(a)).toFixed(1), (-r * Math.cos(a)).toFixed(1)];
  let d = '';
  for (let r = 1; r < R; r++) for (let c = 0; c < n[r]; c++) {
    const id = m.off[r] + c, a0 = 2 * Math.PI * c / n[r], a1 = 2 * Math.PI * (c + 1) / n[r];
    if (!m.link[id].has(m.off[r - 1] + Math.floor(c * n[r - 1] / n[r]))) { const s = P(a0, r * H), e = P(a1, r * H); d += `M${s[0]} ${s[1]}A${r * H} ${r * H} 0 0 1 ${e[0]} ${e[1]}`; }
    if (!m.link[id].has(m.off[r] + (c + 1) % n[r])) { const s = P(a1, r * H), e = P(a1, (r + 1) * H); d += `M${s[0]} ${s[1]}L${e[0]} ${e[1]}`; }
  }
  d += `M0 ${-R * H}A${R * H} ${R * H} 0 1 1 0 ${R * H}A${R * H} ${R * H} 0 1 1 0 ${-R * H}`;
  const sp = curvyPos(m, m.start);
  return `<svg class="mz" viewBox="-96 -96 192 192"><path d="${d}" fill="none" stroke="#2B2B3A" stroke-width="2" stroke-linecap="round"/><polyline class="trail" fill="none" stroke="#FF922B" stroke-width="${Math.min(5, H * .35)}" stroke-linecap="round" stroke-linejoin="round" opacity=".7" points="${sp.join(',')}"/><text class="goal" x="0" y="0" style="font-size:${Math.min(18, H * 1.4)}px">${m.goal}</text><text class="hero" x="${sp[0]}" y="${sp[1]}" style="font-size:${Math.min(14, H * .8)}px">${m.hero}</text></svg>`;
}
function buildCurvy(el, m){
  el.innerHTML = curvySVG(m);
  const svg = el.querySelector('svg'), hero = svg.querySelector('.hero'), trail = svg.querySelector('.trail'), {R, n, off} = m, H = 90 / R;
  let cur = m.start, path = [cur], down = false, won = false;
  const show = () => { const c = curvyPos(m, cur); hero.setAttribute('x', c[0]); hero.setAttribute('y', c[1]); trail.setAttribute('points', path.map(i => curvyPos(m, i).join(',')).join(' ')); };
  // follow open passages (up to 4 steps) toward the cell under the finger
  const stepTo = t => {
    const prev = new Map([[cur, null]]); let fr = [cur];
    for (let d = 0; d < 4 && !prev.has(t); d++) { const nx = []; for (const a of fr) for (const b of m.link[a]) if (!prev.has(b)) { prev.set(b, a); nx.push(b); } fr = nx; }
    if (!prev.has(t)) return false;
    const seq = []; for (let x = t; x !== cur; x = prev.get(x)) seq.unshift(x);
    for (const x of seq) { if (path[path.length - 2] === x) path.pop(); else path.push(x); cur = x; }
    return true;
  };
  const go = e => {
    if (won) return;
    const q = svg.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * 192 - 96, y = (e.clientY - q.top) / q.height * 192 - 96, rho = Math.hypot(x, y);
    if (rho > R * H) return;
    const r = Math.min(R - 1, Math.floor(rho / H)), t = off[r] + (r ? Math.floor(((Math.atan2(x, -y) + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI) * n[r]) : 0);
    if (t === cur) return;
    if (!stepTo(t) && m.nb[cur].includes(t)) wrong(svg);
    show();
    if (cur === 0) { won = true; svg.classList.add('won'); speak(m.name); winNext(1500); }
  };
  svg.onpointerdown = e => { down = true; svg.setPointerCapture(e.pointerId); go(e); };
  svg.onpointermove = e => { if (down) go(e); };
  svg.onpointerup = svg.onpointercancel = () => { down = false; };
  show();
}
// Puzzle: drag the pieces onto the faint shadow of the picture
function makePuzzle(){
  const pool = [...ANIMALS, ...FRUITS, ...VEHICLES, ...BIRDS];
  const pics = shuffled(pool);   // mode 0: shadow + slots, 1: slots only, 2: blank board + small preview picture
  return [[2, 2], [2, 2], [2, 3], [2, 3], [3, 3], [3, 3], [3, 3], [3, 4], [3, 4], [3, 4]].map(([rows, cols], i) => ({rows, cols, mode: i < 4 ? 0 : i < 7 ? 1 : 2, a: pics[i]}));
}
function buildPuzzle(el, r){
  const {rows, cols, a} = r, n = rows * cols, wide = innerWidth > innerHeight * 1.15, gap = 10;
  let B = Math.min(innerHeight * .8, innerWidth * (wide ? .46 : .86));
  const fits = B => {
    const cell = B / cols, H = rows * cell, tc = Math.max(1, Math.floor((wide ? innerWidth * .94 - B - 30 : innerWidth * .94) / (cell + gap))), th = Math.ceil((n + (r.mode === 2 ? 1 : 0)) / tc) * (cell + gap);
    return wide ? H <= innerHeight * .84 && th <= innerHeight * .84 : H + th + 30 <= innerHeight * .86;
  };
  while (!fits(B) && B > 120) B *= .94;
  const cell = B / cols, H = rows * cell, fs = Math.min(B, H) * .8, trayW = wide ? innerWidth * .94 - B - 30 : innerWidth * .94;
  const idxs = Array.from({length: n}, (_, i) => i), at = i => [Math.floor(i / cols), i % cols];
  const slots = idxs.map(i => { const [y, x] = at(i); return `<div class="pslot${r.mode < 2 ? '' : ' hid'}" style="left:${x * cell}px;top:${y * cell}px;width:${cell}px;height:${cell}px"></div>`; }).join('');
  const pcs = shuffled(idxs).map(i => { const [y, x] = at(i); return `<div class="pc" data-i="${i}" style="width:${cell}px;height:${cell}px"><div class="pin" style="width:${B}px;height:${H}px;left:${-x * cell}px;top:${-y * cell}px;font-size:${fs}px">${a.emoji}</div></div>`; }).join('');
  el.innerHTML = `<div class="pz ${wide ? 'wide' : ''}"><div class="pboard" style="width:${B}px;height:${H}px">${slots}${r.mode === 0 ? `<div class="pshadow" style="font-size:${fs}px">${a.emoji}</div>` : ''}</div><div class="ptray" style="width:${trayW}px">${r.mode === 2 ? `<div class="pthumb" style="width:${cell}px;height:${cell}px;font-size:${cell * .7}px">${a.emoji}</div>` : ''}${pcs}</div></div>`;
  const slotEls = el.querySelectorAll('.pslot'); let left = n;
  el.querySelectorAll('.pc').forEach(p => {
    let sx, sy, base, on = false;
    p.onpointerdown = e => { on = true; sx = e.clientX; sy = e.clientY; base = p.getBoundingClientRect(); p.setPointerCapture(e.pointerId); p.style.transition = 'none'; p.classList.add('lift'); };
    p.onpointermove = e => { if (on) p.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px)`; };
    const drop = e => {
      if (!on) return; on = false; p.classList.remove('lift');
      const s = slotEls[+p.dataset.i].getBoundingClientRect(), cx = base.left + cell / 2 + e.clientX - sx, cy = base.top + cell / 2 + e.clientY - sy;
      if (Math.hypot(cx - (s.left + cell / 2), cy - (s.top + cell / 2)) < cell * .55) {
        p.style.transition = 'transform .2s'; p.style.transform = `translate(${s.left - base.left}px,${s.top - base.top}px)`; p.classList.add('placed');
        if (--left === 0) { speak(a.name); winNext(1800); }
      } else { p.style.transition = 'transform .25s'; p.style.transform = ''; }
    };
    p.onpointerup = p.onpointercancel = drop;
  });
}
// Sorting: drag each picture into the right basket (10 rounds: 4 items, then 6)
function makeSort(){
  const T = [
    [['Fruits','🍎'], ['Vegetables','🥕'], FRUITS, VEGETABLES.filter(x => !['Tomato','Pumpkin','Peanut'].includes(x.name))],
    [['Fly','🕊️'], ['Swim','🐟'], E([['Butterfly','🦋'],['Bee','🐝'],['Parrot','🦜'],['Eagle','🦅'],['Owl','🦉'],['Sparrow','🐦']]), E([['Fish','🐟'],['Whale','🐳'],['Dolphin','🐬'],['Octopus','🐙'],['Crab','🦀'],['Shark','🦈']])],
    [['Big','🐘'], ['Small','🐜'], E([['Elephant','🐘'],['Whale','🐳'],['Giraffe','🦒'],['Bus','🚌'],['Ship','🚢'],['Train','🚆']]), E([['Mouse','🐭'],['Ant','🐜'],['Ladybug','🐞'],['Snail','🐌'],['Bee','🐝'],['Cherry','🍒']])],
    [['Road','🚗'], ['Sky','✈️'], E([['Car','🚗'],['Bus','🚌'],['Truck','🚚'],['Taxi','🚕'],['Tractor','🚜'],['Motorcycle','🏍️']]), E([['Airplane','✈️'],['Helicopter','🚁'],['Rocket','🚀'],['Balloon','🎈'],['UFO','🛸']])],
    [['Farm','🐮'], ['Wild','🦁'], E([['Cow','🐮'],['Pig','🐷'],['Sheep','🐑'],['Horse','🐴'],['Chicken','🐔'],['Duck','🦆']]), E([['Lion','🦁'],['Tiger','🐯'],['Elephant','🐘'],['Zebra','🦓'],['Giraffe','🦒'],['Bear','🐻']])],
    [['Hot','🔥'], ['Cold','❄️'], E([['Fire','🔥'],['Sun','☀️'],['Hot drink','☕'],['Chili','🌶️'],['Volcano','🌋']]), E([['Snowflake','❄️'],['Snowman','⛄'],['Ice cream','🍦'],['Cold face','🥶'],['Penguin','🐧']])],
    [['Day','☀️'], ['Night','🌙'], E([['Sun','☀️'],['Rainbow','🌈'],['Rooster','🐓'],['Sunflower','🌻'],['Bicycle','🚲']]), E([['Moon','🌙'],['Star','⭐'],['Owl','🦉'],['Bed','🛏️'],['Sleepy','😴'],['Bat','🦇']])]
  ];
  return Array.from({length: 10}, (_, i) => {
    const [a, b, A, B] = T[i % T.length], k = i < 4 ? 2 : 3, flip = Math.random() < .5;
    const items = shuffled([...shuffled(A).slice(0, k).map(x => ({...x, side: flip ? 1 : 0})), ...shuffled(B).slice(0, k).map(x => ({...x, side: flip ? 0 : 1}))]);
    return {baskets: flip ? [b, a] : [a, b], items};
  });
}
function buildSort(el, r){
  el.innerHTML = `<div class="stray">${r.items.map((a, i) => `<div class="sit" data-i="${i}"><div class="emo">${a.emoji}</div></div>`).join('')}</div><div class="sbaskets">${r.baskets.map(b => `<div class="bk"><div class="bn"><span class="emo">${b[1]}</span>${b[0]}</div><div class="bin"></div></div>`).join('')}</div>`;
  const bks = [...el.querySelectorAll('.bk')]; let left = r.items.length;
  el.querySelectorAll('.sit').forEach(t => {
    const it = r.items[+t.dataset.i]; let sx, sy, on = false;
    t.onpointerdown = e => { on = true; sx = e.clientX; sy = e.clientY; t.setPointerCapture(e.pointerId); t.style.transition = 'none'; t.classList.add('lift'); speak(it.name); };
    t.onpointermove = e => { if (on) t.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px) scale(1.1)`; };
    const drop = e => {
      if (!on) return; on = false; t.classList.remove('lift');
      const hit = bks.findIndex(b => { const q = b.getBoundingClientRect(); return e.clientX > q.left && e.clientX < q.right && e.clientY > q.top && e.clientY < q.bottom; });
      if (hit === it.side) {
        bks[hit].querySelector('.bin').insertAdjacentHTML('beforeend', `<span class="emo">${it.emoji}</span>`);
        t.style.visibility = 'hidden'; t.style.pointerEvents = 'none';
        bks[hit].classList.add('ok'); setTimeout(() => bks[hit].classList.remove('ok'), 400);
        if (--left === 0) winNext(1300);
      } else { if (hit >= 0) wrong(bks[hit]); t.style.transition = 'transform .25s'; t.style.transform = ''; }
    };
    t.onpointerup = t.onpointercancel = drop;
  });
}
// Patterns: pick what comes next (AB, AAB, ABC ... getting harder)
function makePattern(){
  const sets = [['🔴','🔵','🟡','🟢','🟣','🟠'], ['⭐','❤️','🔺','🔷','🟩','🟣'], ANIMALS.map(a => a.emoji), FRUITS.map(a => a.emoji)];
  return ['AB', 'AB', 'AAB', 'ABB', 'ABC', 'ABC', 'AABB', 'AAB', 'ABCD', 'AABC'].map((t, i) => {
    const S = shuffled(sets[i < 2 ? 0 : (i + 1) % 4]), L = [...new Set(t)], sym = Object.fromEntries(L.map((c, k) => [c, S[k]]));
    const seq = Array.from({length: 2 * t.length + 1}, (_, k) => sym[t[k % t.length]]), ans = seq.pop();
    return {seq, ans, opts: shuffled([ans, ...shuffled(S.filter(s => s !== ans)).slice(0, 2)])};
  });
}
function buildPattern(el, r){
  el.innerHTML = `<div class="prow" style="--n:${r.seq.length + 1}">${r.seq.map(s => `<div class="pt"><span class="emo">${s}</span></div>`).join('')}<div class="pt q">?</div></div><div class="name">What comes next?</div><div class="frow">${r.opts.map(o => `<button class="oc"><div class="emo">${o}</div></button>`).join('')}</div>`;
  let done = false; const q = el.querySelector('.q');
  el.querySelectorAll('.oc').forEach((b, i) => b.onclick = () => {
    if (done) return;
    if (r.opts[i] === r.ans) { done = true; b.classList.add('ok'); q.classList.add('ok'); q.innerHTML = `<span class="emo">${r.ans}</span>`; winNext(1400); } else wrong(b);
  });
}
// Connect the dots: tap 1, 2, 3 ... in order; the picture fills in at the end
const dotNorm = pts => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), s = 76 / Math.max(x1 - x0, y1 - y0); return pts.map(p => [+(50 + (p[0] - (x0 + x1) / 2) * s).toFixed(1), +(50 + (p[1] - (y0 + y1) / 2) * s).toFixed(1)]); };
function dotEqual(d, n){
  d = [...d, d[0]]; const c = [0];
  for (let i = 1; i < d.length; i++) c.push(c[i - 1] + Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]));
  return Array.from({length: n}, (_, j) => { const t = c[c.length - 1] * j / n; let i = 1; while (c[i] < t) i++; const f = (t - c[i - 1]) / (c[i] - c[i - 1] || 1); return [d[i - 1][0] + (d[i][0] - d[i - 1][0]) * f, d[i - 1][1] + (d[i][1] - d[i - 1][1]) * f]; });
}
const dotPoly = n => dotNorm(Array.from({length: n}, (_, i) => [Math.sin(2 * Math.PI * i / n), -Math.cos(2 * Math.PI * i / n)]));
const dotStar = k => dotNorm(Array.from({length: 2 * k}, (_, i) => { const a = Math.PI * i / k, r = i % 2 ? .45 : 1; return [r * Math.sin(a), -r * Math.cos(a)]; }));
const dotHeart = n => dotNorm(dotEqual(Array.from({length: 400}, (_, i) => { const t = 2 * Math.PI * i / 400; return [16 * Math.sin(t) ** 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; }), n));
const dotOval = n => dotNorm(dotEqual(Array.from({length: 400}, (_, i) => { const t = 2 * Math.PI * i / 400; return [.78 * Math.sin(t), -Math.cos(t)]; }), n));
function makeConnect(){
  const cols = ['#E8590C','#1C7ED6','#2F9E44','#D6336C','#7048E8','#E67700','#0CA678','#C92A2A','#F59F00','#D6336C'];
  return [['Pentagon', dotPoly(5)], ['Hexagon', dotPoly(6)], ['Octagon', dotPoly(8)], ['Star', dotStar(5)], ['Heart', dotHeart(10)], ['Star', dotStar(6)], ['Balloon', dotOval(14)], ['Star', dotStar(8)], ['Sun', dotPoly(20)], ['Heart', dotHeart(20)]].map(([name, pts], i) => ({name, pts, color: cols[i]}));
}
function buildConnect(el, r){
  const pts = r.pts, N = pts.length, R = N > 10 ? 4.3 : 5.2, str = a => a.map(p => p.join(',')).join(' ');
  el.innerHTML = `<svg class="cd" viewBox="0 0 100 100"><polygon class="cfill" points="${str(pts)}" fill="${r.color}" opacity="0"/><polyline class="cline" points="" fill="none" stroke="${r.color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>${pts.map((p, i) => `<g class="cdot"><circle cx="${p[0]}" cy="${p[1]}" r="${R}"/><text x="${p[0]}" y="${p[1]}" font-size="${R * 1.15}">${i + 1}</text></g>`).join('')}</svg><div class="name">&nbsp;</div>`;
  const svg = el.querySelector('svg'), dots = [...svg.querySelectorAll('.cdot')], line = svg.querySelector('.cline'), fill = svg.querySelector('.cfill');
  let k = 0;
  const mark = () => dots.forEach((d, i) => { d.classList.toggle('done', i < k); d.classList.toggle('nx', i === k); });
  mark();
  svg.onpointerdown = e => {
    if (k >= N) return;
    const q = svg.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * 100, y = (e.clientY - q.top) / q.height * 100;
    let best = -1, bd = 9; pts.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = i; } });
    if (best === k) {
      k++; line.setAttribute('points', str(pts.slice(0, k))); speak(String(k)); mark();
      if (k === N) {
        line.setAttribute('points', str([...pts, pts[0]])); fill.setAttribute('opacity', .85);
        el.querySelector('.name').textContent = r.name + '!'; setTimeout(() => speak(r.name), 700); winNext(2600);
      }
    } else if (best >= 0) wrong(svg);
  };
}
// More or less: tap the bigger (later sometimes the smaller) group; no counting needed
function makeMoreLess(){
  const P = [[2, 8], [3, 9], [5, 10], [4, 9], [8, 13], [10, 15], [12, 16], [14, 18], [17, 20], [20, 23]], fruit = shuffled(FRUITS);
  return P.map(([lo, hi], i) => { const flip = Math.random() < .5; return {a: flip ? hi : lo, b: flip ? lo : hi, ask: i >= 6 && i % 2 === 0 ? 'less' : 'more', emoji: i % 3 === 1 ? fruit[i].emoji : null, r: hi > 10 ? 6 : 9}; });
}
function buildMoreLess(el, r){
  const ns = [r.a, r.b], win = r.ask === 'less' ? Math.min(...ns) : Math.max(...ns), q = r.ask === 'less' ? 'Which has FEWER?' : 'Which has MORE?';
  el.innerHTML = `<div class="mol">${ns.map(n => `<button class="mbtn">${dotsSVG(n, r.r, r.emoji)}<div class="mnum">&nbsp;</div></button>`).join('')}</div><div class="name">${q}</div>`;
  speak(q.toLowerCase().replace('?', '').replace('which', 'Which') + '?');
  let done = false; const bs = [...el.querySelectorAll('.mbtn')];
  bs.forEach((b, i) => b.onclick = () => {
    if (done) return;
    if (ns[i] === win) { done = true; b.classList.add('ok'); bs.forEach((x, k) => { x.querySelector('.mnum').textContent = ns[k]; }); speak(String(win)); winNext(1800); } else wrong(b);
  });
}
// Dot flash quiz: dots show for about 1 second, then pick the number
function makeDotFlash(){
  return [2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map(n => ({n, opts: shuffled([n, ...shuffled([-3, -2, -1, 1, 2, 3].map(d => n + d).filter(x => x >= 1)).slice(0, 2)])}));
}
function buildDotFlash(el, r){
  el.innerHTML = dotsSVG(r.n) + '<div class="name">Look!</div>'; speak('Look!');
  const token = deck, at = idx;
  setTimeout(() => {
    if (deck !== token || idx !== at || $('player').classList.contains('hidden')) return;
    el.innerHTML = `<div class="name">How many?</div><div class="crow">${r.opts.map(o => `<button class="cb">${o}</button>`).join('')}</div>`;
    speak('How many?'); let done = false;
    el.querySelectorAll('.cb').forEach((b, i) => b.onclick = () => {
      if (done) return;
      if (r.opts[i] === r.n) { done = true; b.classList.add('ok'); speak(String(r.n)); winNext(1400); } else wrong(b);
    });
  }, r.n > 12 ? 1500 : 1000);
}
// Flash and hide: see a picture for 2 seconds, then pick it from 3
function makeFlash(){
  const pool = [...ANIMALS, ...FRUITS, ...VEHICLES, ...BIRDS];
  return Array.from({length: 10}, () => { const [t, a, b] = shuffled(pool); return {t, opts: shuffled([t, a, b])}; });
}
function buildFlash(el, r){
  el.innerHTML = `<div class="emo big">${r.t.emoji}</div><div class="name">Look!</div>`; speak('Look!');
  const token = deck, at = idx;
  setTimeout(() => {
    if (deck !== token || idx !== at || $('player').classList.contains('hidden')) return;
    el.innerHTML = `<div class="name">What was it?</div><div class="frow">${r.opts.map(a => `<button class="oc"><div class="emo">${a.emoji}</div></button>`).join('')}</div>`;
    speak('What was it?'); let done = false;
    el.querySelectorAll('.oc').forEach((b, i) => b.onclick = () => {
      if (done) return;
      if (r.opts[i] === r.t) { done = true; b.classList.add('ok'); speak(r.t.name); winNext(1500); } else wrong(b);
    });
  }, 2000);
}
let cd = null;
function stopCountdown(){ clearInterval(cd); cd = null; $('ready').classList.add('hidden'); }
function countdown(){
  let n = 3; const r = $('ready'); r.textContent = n; r.classList.remove('hidden');
  cd = setInterval(() => { if (--n === 0) { stopCountdown(); startTimer(); } else r.textContent = n; }, 800);
}
// Dot cards: n red dots in random places, to see the amount instead of counting
function dotsSVG(n, rFix, emoji){
  let r = rFix || (n <= 10 ? 9 : n <= 30 ? 6 : n <= 60 ? 4.2 : 3.1), pts = [];
  for (let tries = 0; pts.length < n; ) {
    const x = r + 1 + Math.random() * (98 - 2 * r), y = r + 1 + Math.random() * (98 - 2 * r);
    if (pts.every(p => Math.hypot(p[0] - x, p[1] - y) > 2 * r + .8)) pts.push([x, y]);
    else if (++tries > 3000) { r *= .94; pts = []; tries = 0; }
  }
  return `<svg class="dotcard" viewBox="0 0 100 100"><rect width="100" height="100" rx="6" fill="#fff"/>${pts.map(p => emoji ? `<text x="${p[0]}" y="${p[1]}" font-size="${r * 2}" text-anchor="middle" dominant-baseline="central">${emoji}</text>` : `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#E03131"/>`).join('')}</svg>`;
}
const dotsHTML = n => dotsSVG(n) + `<div class="name">${n}</div>`;
// Memory game: each round has more pairs
function buildMemory(el, pairs){
  const set = shuffled(ANIMALS).slice(0, pairs), cards = shuffled([...set, ...set]), total = cards.length;
  const cols = Math.min(total, Math.max(2, Math.round(Math.sqrt(total * innerWidth / innerHeight)))), rows = Math.ceil(total / cols);
  const s = Math.min(innerHeight * .74 / rows, innerWidth * .9 / cols) - 12;
  el.innerHTML = `<div class="mgrid" style="--s:${s}px;grid-template-columns:repeat(${cols},${s}px)">${cards.map(a => `<button class="mc" data-k="${a.name}"><span class="mf">${a.emoji}</span><b class="mb">?</b></button>`).join('')}</div>`;
  let open = [], left = pairs, lock = false; const token = deck, at = idx;
  el.querySelectorAll('.mc').forEach(b => b.onclick = () => {
    if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
    b.classList.add('up'); speak(b.dataset.k); open.push(b);
    if (open.length < 2) return;
    const [p, q] = open; open = [];
    if (p.dataset.k === q.dataset.k) {
      p.classList.replace('up', 'done'); q.classList.replace('up', 'done');
      if (--left === 0) setTimeout(() => { if (deck === token && idx === at && !$('player').classList.contains('hidden')) next(); }, 1300);
    } else { lock = true; setTimeout(() => { p.classList.remove('up'); q.classList.remove('up'); lock = false; }, 900); }
  });
}
// Tracing: faint guide letter with a finger-drawing canvas on top
function buildTrace(el, ch){
  el.innerHTML = `<div class="tpanel"><div class="tg ${cat.cls || ''}">${ch}</div><canvas></canvas></div><div class="tbtns"><button id="tPrev">\u25C0</button><button id="tClear">Clear</button><button id="tNext">\u25B6</button></div>`;
  const cv = el.querySelector('canvas'), w = cv.parentNode.clientWidth, h = cv.parentNode.clientHeight, dpr = devicePixelRatio || 1;
  cv.width = w * dpr; cv.height = h * dpr;
  const g = cv.getContext('2d'); g.lineCap = g.lineJoin = 'round'; g.lineWidth = cv.width * .06;
  g.strokeStyle = ['#E8590C','#1C7ED6','#2F9E44','#D6336C','#7048E8'][idx % 5];
  let on = false, lx, ly;
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = e => { on = true; cv.setPointerCapture(e.pointerId); [lx, ly] = pos(e); g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + .1, ly); g.stroke(); };
  cv.onpointermove = e => { if (!on) return; const [x, y] = pos(e); g.beginPath(); g.moveTo(lx, ly); g.lineTo(x, y); g.stroke(); lx = x; ly = y; };
  cv.onpointerup = cv.onpointercancel = () => { on = false; };
  $('tClear').onclick = () => g.clearRect(0, 0, cv.width, cv.height);
  $('tNext').onclick = next; $('tPrev').onclick = prev;
}
const shuffled = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
// Shadow match: 10 cards, 2 animals each, every animal used once per game
const makePairs = () => { const a = shuffled(ANIMALS); return Array.from({length: 10}, (_, i) => [a[2 * i], a[2 * i + 1]]); };
function buildMatch(el, pair){
  const sh = Math.random() < .5 ? pair : [pair[1], pair[0]];
  const tile = (cls, a) => `<div class="${cls}" data-k="${a.name}"><div class="emo">${a.emoji}</div></div>`;
  el.innerHTML = `<div class="mrow">${pair.map(a => tile('drag', a)).join('')}</div><div class="mrow">${sh.map(a => tile('slot shade', a)).join('')}</div>`;
  let left = 2; const token = deck, at = idx;
  el.querySelectorAll('.drag').forEach(d => makeDraggable(d, () => {
    if (--left === 0) setTimeout(() => { if (deck === token && idx === at && !$('player').classList.contains('hidden')) next(); }, 1300);
  }));
}
function makeDraggable(d, onMatch){
  let sx, sy, on = false;
  d.addEventListener('pointerdown', e => { on = true; sx = e.clientX; sy = e.clientY; d.setPointerCapture(e.pointerId); d.style.transition = 'none'; d.classList.add('lift'); speak(d.dataset.k); });
  d.addEventListener('pointermove', e => { if (on) d.style.transform = `translate(${e.clientX - sx}px,${e.clientY - sy}px) scale(1.08)`; });
  const drop = e => {
    if (!on) return; on = false; d.classList.remove('lift');
    d.style.pointerEvents = 'none';
    const t = document.elementFromPoint(e.clientX, e.clientY);
    d.style.pointerEvents = '';
    const slot = t && t.closest('.slot:not(.done)');
    if (slot && slot.dataset.k === d.dataset.k) {
      slot.classList.add('done'); slot.classList.remove('shade');
      d.style.visibility = 'hidden'; d.style.pointerEvents = 'none'; onMatch();
    } else {
      if (slot) { slot.classList.add('no'); setTimeout(() => slot.classList.remove('no'), 400); }
      d.style.transition = 'transform .25s'; d.style.transform = '';
    }
  };
  d.addEventListener('pointerup', drop); d.addEventListener('pointercancel', drop);
}
function start(c){
  cat = c; idx = 0;
  deck = c.type === 'match' ? makePairs() : c.make ? c.make() : [...c.items];
  if (opts.shuffle && !FIXED.includes(c.type)) deck = shuffled(deck);
  $('player').classList.toggle('match', c.type === 'match');
  $('player').classList.toggle('noz', NOZONE.includes(c.type));
  $('player').classList.toggle('space', c.type === 'solar');
  show('player'); render(); if (opts.auto && !NOZONE.includes(c.type)) countdown(); else startTimer();
}
function render(quiet){
  const it = deck[idx], el = $('card');
  const bg = cat.type === 'color' ? '#D9D9D9' : cat.type === 'solar' ? '#10133a' : COLORS[idx % COLORS.length];
  el.style.background = bg;
  $('player').style.background = bg;
  if (cat.type === 'opp') el.innerHTML = `<div class="orow"><div class="opp"><div class="emo">${it[1]}</div><div class="oname">${it[0]}</div></div><div class="vs">\u2194</div><div class="opp"><div class="emo">${it[3]}</div><div class="oname">${it[2]}</div></div></div>`;
  else if (cat.type === 'match') buildMatch(el, it);
  else if (cat.type === 'dots') el.innerHTML = dotsHTML(it);
  else if (cat.type === 'memory') buildMemory(el, it);
  else if (cat.type === 'trace') buildTrace(el, it);
  else if (cat.type === 'odd') buildOdd(el, it);
  else if (cat.type === 'count') buildCount(el, it);
  else if (cat.type === 'flash') buildFlash(el, it);
  else if (cat.type === 'maze') buildMaze(el, it);
  else if (cat.type === 'puzzle') buildPuzzle(el, it);
  else if (cat.type === 'sort') buildSort(el, it);
  else if (cat.type === 'pattern') buildPattern(el, it);
  else if (cat.type === 'connect') buildConnect(el, it);
  else if (cat.type === 'moreless') buildMoreLess(el, it);
  else if (cat.type === 'curvy') buildCurvy(el, it);
  else if (cat.type === 'dotflash') buildDotFlash(el, it);
  else if (cat.type === 'solar') el.innerHTML = solarSVG(it);
  else if (cat.type === 'text') el.innerHTML = `<div class="glyph ${cat.cls || ''}">${it}</div>`;
  else if (cat.type === 'word') el.innerHTML = `<div class="glyph word ${cat.cls || ''}">${it}</div>`;
  else if (cat.type === 'animal') el.innerHTML = `<div class="pic"><img class="photo" src="images/${cat.imgDir || cat.id}/${slug(it.en || it.name)}.jpg" data-e="${it.emoji}" alt="${it.name}" onerror="useEmoji(this)"></div><div class="name ${cat.cls || ''}">${it.name}</div>`;
  else if (cat.type === 'num') el.innerHTML = `<div class="num" style="display:contents"><div class="glyph">${it}</div><div class="dots">${'<i></i>'.repeat(it)}</div></div>`;
  else if (cat.type === 'color') el.innerHTML = `<div class="glyph" style="font-size:0"><div class="sq" style="background:${it.hex}"></div></div><div class="name">${it.name}</div>`;
  else el.innerHTML = `<div class="glyph" style="font-size:0"><svg viewBox="0 0 100 100" fill="currentColor">${SHAPES[it]}</svg></div><div class="name">${it}</div>`;
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  $('barFill').style.width = ((idx + 1) / deck.length * 100) + '%';
  if (!quiet && !SILENT.includes(cat.type)) speak(cat.type === 'opp' ? it[0] + ', ' + it[2] : typeof it === 'object' ? it.name : String(it));
}
// Photos live in images/<category id>/<name>.jpg ; if a photo is missing, the emoji is shown instead
const slug = s => s.toLowerCase().replace(/ /g, '-');
function useEmoji(img){ const d = document.createElement('div'); d.className = 'glyph emoji'; d.textContent = img.dataset.e;
  try { if ([...new Intl.Segmenter().segment(img.dataset.e)].length > 1) { d.style.fontSize = 'min(22vh,30vw)'; d.style.whiteSpace = 'nowrap'; } } catch (e) {}
  img.replaceWith(d); }
function speak(t){
  if (!opts.sound || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t); u.rate = .85; u.lang = cat.lang || 'en-US'; speechSynthesis.speak(u);
}
function next(){ if (idx < deck.length - 1) { idx++; render(); } else finish(); }
function prev(){ if (idx > 0) { idx--; render(); } }
function startTimer(){ stopTimer(); if (opts.auto && !NOZONE.includes(cat.type)) timer = setInterval(next, opts.speed * 1000); }
function stopTimer(){ clearInterval(timer); timer = null; }
function goHome(){ stopTimer(); stopCountdown(); speechSynthesis && speechSynthesis.cancel(); show('home'); }
function finish(){ stopTimer(); show('done'); confetti(); speak('Great job!'); }

$('zr').onclick = () => { next(); startTimer(); };
$('zl').onclick = () => { prev(); startTimer(); };
$('homeBtn').onclick = e => { e.stopPropagation(); goHome(); };
$('doneHome').onclick = goHome;
$('again').onclick = () => start(cat);
document.addEventListener('keydown', e => {
  if ($('player').classList.contains('hidden') || NOZONE.includes(cat.type)) return;
  if (e.key === 'ArrowRight' || e.key === ' ') next();
  if (e.key === 'ArrowLeft') prev();
});
// swipe (left swipe = next, right swipe = previous)
let sx = null;
$('player').addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, {passive:true});
$('player').addEventListener('touchend', e => {
  if (sx === null || NOZONE.includes(cat.type)) { sx = null; return; } const dx = e.changedTouches[0].clientX - sx; sx = null;
  if (Math.abs(dx) > 60) { dx < 0 ? next() : prev(); e.preventDefault(); startTimer(); }
});

// ---- Confetti ----
function confetti(){
  const cv = $('confetti'), ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#FFD43B','#FF6B6B','#4DABF7','#40C057','#F06595','#9775FA'];
  const ps = Array.from({length:220}, () => ({
    x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .5,
    w: 8 + Math.random() * 10, h: 5 + Math.random() * 8, c: cols[Math.floor(Math.random() * cols.length)],
    vy: 3 + Math.random() * 5, vx: -2 + Math.random() * 4, r: Math.random() * 6, vr: -.2 + Math.random() * .4
  }));
  const end = performance.now() + 5000;
  (function frame(t){
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore(); });
    if (t < end) requestAnimationFrame(frame); else ctx.clearRect(0, 0, cv.width, cv.height);
  })(performance.now());
}

addEventListener('resize', () => { if (cat && ['solar', 'trace', 'puzzle'].includes(cat.type) && !$('player').classList.contains('hidden')) render(true); });

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
