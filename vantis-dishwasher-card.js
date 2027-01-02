/* Vantis Dishwasher Card v0.5.3
 * UI and editor adapted from Vantis Vacuum Card v1.0.1.
 * Copyright (c) 2026 andreidima11 | MIT
 * https://github.com/andreidima11/vantis-vacuum-card

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
'use strict';
const TYPE = 'vantis-dishwasher-card', VERSION='0.5.3';
if(customElements.get(TYPE))return;
  const themes = ['vantis', 'classic', 'noctis'];
  const sizes = ['small', 'medium', 'large'];
const repeat = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
const glyphs = {
  close:'M6 6 18 18M6 18 18 6', down:'m6 9 6 6 6-6',
  settings:'M9 3h6l.5 2.5 2 1.2 2.5-.8 2 4.5-2 1.6v2l1.5 1.6-2.5 4-2.5-.8-2 1L14 22h-4l-.5-2.2-2-1-2.5.8-2.5-4L4 14v-2l-2-1.6 2-4.5 2.5.8 2-1.2zM15.5 12.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0',
  link:'M2 8q10-9 20 0M5 12q7-6 14 0M9 16q3-3 6 0M12 20h.01',
  power:'M12 2v10M6.5 5a9 9 0 1 0 11 0',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
  water:'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13ZM8.5 15q0 2 2 3',
  energy:'M14 2 4 14h7l-1 8 10-13h-7z',
  glass:'M7 3h10l1 7a6 6 0 0 1-12 0L7 3Zm5 13v5m-4 0h8M6.5 9h11',
  wave:'M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0',
  steam:'M6 20c-5-6 5-10 0-16m6 16c-5-6 5-10 0-16m6 16c-5-6 5-10 0-16',
  check:'m4 12 5 5L20 6',
  pause:'M7 5h2v14H7zM15 5h2v14h-2z',
  start:'M6 4v16l13-8z', stop:'M5 5h14v14H5z',
  options:'M3 7h3m5 0h10M3 17h9m5 0h4M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm6 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  alert:'M12 3 2 21h20L12 3Zm0 6v5m0 3h.01', lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  dishes:'M2 12h20l-3 7H5zM5 12a7 7 0 0 1 14 0M8 12a4 4 0 0 1 8 0'
};
const icon = k => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(['start','pause','stop'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[k]+'"/></svg>';
function machine(){
  const rack = y=>`<g transform="translate(0 ${y})">
    <g fill="none" stroke="#193545" stroke-width="4">
      ${repeat(15,i=>`<path d="M${28+i*10} -10v14"/>`)}
      <path d="M23 -10H173M23 4H173"/>
    </g>
    <g fill="none" stroke="#a0bdcc" stroke-width="2.1">
      ${repeat(15,i=>`<path d="M${28+i*10} -11V3"/>`)}
      <path d="M23 -11H173M23 3H173"/>
    </g><rect x="76" y="-13" width="44" height="9" rx="3" fill="url(#rim)"/>
    <rect x="83" y="-10" width="30" height="2" rx="1" fill="#435764"/></g>`;
  const star = (x,y,s,i)=>`<g transform="translate(${x},${y}) scale(${s})"><path class="twinkle" style="animation-delay:-${i*.47}s" d="M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12" fill="#fff"/></g>`;
  return `<svg class="machine" viewBox="0 0 196 237" aria-hidden="true">
   <defs>
    <radialGradient id="soap" cx=".41" cy=".35" r=".66">
      <stop stop-color="#f0fcff" stop-opacity=".12"/><stop offset=".62" stop-color="#38caff" stop-opacity=".35"/>
      <stop offset=".84" stop-color="#94f9ff" stop-opacity=".8"/><stop offset="1" stop-color="#a7baff"/>
    </radialGradient>
    <linearGradient id="steel"><stop stop-color="#8597a8"/><stop offset=".04" stop-color="#e4ecf1"/><stop offset=".29" stop-color="#f8fcff"/><stop offset=".62" stop-color="#b5c5d2"/><stop offset=".89" stop-color="#e2ebf1"/><stop offset="1" stop-color="#8798aa"/></linearGradient>
    <linearGradient id="wire"><stop stop-color="#86a8b8"/><stop offset=".5" stop-color="#ebf8ff"/><stop offset="1" stop-color="#839cae"/></linearGradient>
    <linearGradient id="rim" x2="0" y2="1"><stop stop-color="#f2fbff"/><stop offset=".45" stop-color="#869caa"/><stop offset="1" stop-color="#354758"/></linearGradient>
    <linearGradient id="glass" x2=".95" y2=".23"><stop stop-color="#93ddff" stop-opacity=".85"/><stop offset=".3" stop-color="#dfffff" stop-opacity=".22"/><stop offset=".67" stop-color="#37aeff" stop-opacity=".5"/><stop offset="1" stop-color="#e5ffff" stop-opacity=".95"/></linearGradient>
    <linearGradient id="plate" x2=".85" y2=".34"><stop stop-color="#a7c7da"/><stop offset=".5" stop-color="#f9feff"/><stop offset="1" stop-color="#b2d8e6"/></linearGradient>
    <linearGradient id="panel" x2=".81" y2=".27"><stop stop-color="#0e1620"/><stop offset=".45" stop-color="#344758"/><stop offset=".53" stop-color="#17212c"/><stop offset="1" stop-color="#090f18"/></linearGradient>
    <radialGradient id="tub"><stop stop-color="var(--tub)"/><stop offset="1" stop-color="#081627"/></radialGradient>
    <linearGradient id="stream" x2="0" y2="1"><stop stop-color="#9defff" stop-opacity=".2"/><stop offset=".5" stop-color="#6ceaff"/><stop offset="1" stop-color="#ecffff"/></linearGradient>
    <clipPath id="window"><rect x="21" y="46" width="154" height="150" rx="7"/></clipPath>
   </defs>
   <g class="assembly">
   <ellipse cx="98" cy="227" rx="93" ry="7" fill="#010610" opacity=".34"/>
   <rect x="19" y="212" width="158" height="14" rx="4" fill="#08101a"/>
   <rect x="10" y="6" width="176" height="214" rx="9" fill="url(#steel)" stroke="#d3e2ec"/>
   <rect x="12" y="8" width="172" height="29" rx="6" fill="url(#panel)"/>
   <path d="M10 40H186" stroke="#4d6073" stroke-width="2"/>
   <g stroke="var(--led)" stroke-linecap="round" stroke-width="1.65" fill="none">
     <path d="M28 16v6m-4-4a6 6 0 1 0 8 0"/>
     <path d="M149 21h.1m8 0h.1m8 0h.1" stroke-width="3.7"/>
   </g>
   <rect x="71" y="12" width="54" height="20" rx="3" fill="#050c13" stroke="#43505d"/>
   <text id="digits" x="98" y="27" text-anchor="middle" fill="var(--led)" font-family="monospace" font-size="15" font-weight="bold" letter-spacing="1"></text>
   <rect x="17" y="43" width="162" height="156" rx="9" fill="#475868"/>
   <g clip-path="url(#window)">
     <rect x="21" y="46" width="154" height="150" fill="url(#tub)"/>
     <path d="M21 46 32 59v120l-11 17m154 0-11-17V59l11-13" fill="#ceefff" opacity=".15"/>
     <rect x="32" y="58" width="132" height="120" rx="10" fill="none" stroke="var(--led)" opacity=".34"/>
     ${repeat(2,i=>`<g transform="translate(${36+i*35},65) rotate(-8 12 14)"><rect x="17" y="9" width="14" height="16" rx="6" fill="none" stroke="#d7efff" stroke-width="4"/><path d="M0 33 2 4Q2 0 7 0H19Q23 0 23 4L25 33Z" fill="url(#plate)"/><path d="M1 28H24" stroke="#4f9bbb" stroke-width="2"/></g>`)}
     ${repeat(2,i=>`<g transform="translate(${107+i*31},56)" stroke="#bcefff" stroke-width="1.8"><path d="M4 1H22M13 1V14"/><path d="M2 40Q-3 14 13 14T24 40Z" fill="url(#glass)"/><path d="M6 33Q4 24 9 21" fill="none" stroke="white"/></g>`)}
     ${rack(102)}
     <path d="M35 113H161" stroke="#718fa1" stroke-width="4"/>
     ${repeat(5,i=>`<g transform="translate(${47+i*16} 151) rotate(12)"><ellipse rx="17" ry="28" fill="url(#plate)" stroke="#709ab1" stroke-width="1.4"/><ellipse cx="3" rx="10" ry="21" stroke="#8db1c4" fill="none" stroke-width="1.5"/><path d="M-9-16Q-2-29 6-22" fill="none" stroke="white" stroke-width="2.4"/></g>`)}
     <g stroke="#d8eaf3" stroke-width="3" fill="none" stroke-linecap="round">
      <path d="M144 168l-4-28m-5-11 1 9q5 6 9-1l-1-9m-4 1 1 9m12 30 5-26"/>
      <ellipse cx="159" cy="135" rx="4.3" ry="8" fill="url(#rim)" transform="rotate(10 159 135)"/>
     </g>
     <rect x="132" y="151" width="32" height="23" rx="4" fill="#566e86" stroke="#9ab4c7"/>
     ${rack(174)}
     <g class="wet">
      <path class="swell-back" d="M-72 184 ${'q18 -7 36 0t36 0 '.repeat(5)}v20h-360Z" fill="#269df4" fill-opacity=".72" stroke="#7eeaff" stroke-width="1.25"/>
      <path class="swell-front" d="M0 188 ${'q14 6 28 0t28 0 '.repeat(5)}v16h-280Z" fill="#1ecbe9" fill-opacity=".89" stroke="#bcfaff" stroke-width="1.65"/>
      <path class="glints" d="M29 192h8m7 0h3m38 -1h11m35 2h7m6 0h2" stroke="#e0ffff" stroke-width="1.7" stroke-linecap="round"/>
      ${repeat(2,j=>`<g class="${j?'lower':'upper'}" transform="translate(0,${j?187:112})"><g class="jets" style="animation-delay:-${j*1.1}s">
       ${repeat(9,i=>`<path d="M${45+i*13} 0 q${(i-4)*5} -${43+i%3*7} ${(i-4)*6} -${48+i%3*6}" fill="none" stroke="url(#stream)" stroke-width="2.4" stroke-linecap="round" class="spray" style="animation-delay:-${i*.13}s"/>`)}
      </g></g>`)}
      <g class="suds">
       <g class="foam">${repeat(32,i=>`<circle cx="${23+i*4.85}" cy="${184+Math.sin(i*.62)*2.6-i%3}" r="${2.6+i*7%5*.72}" fill="#b7f5ff" fill-opacity=".72" stroke="#f3ffff" stroke-width=".8"/>`)}</g>
       ${repeat(19,i=>`<g transform="translate(${32+i*51%131} ${i%3===0?112:181})">
         <g class="bubble" style="animation-delay:-${(i*.83).toFixed(2)}s;animation-duration:${(2.1+i%6*.33).toFixed(2)}s">
           <g transform="scale(${.55+(i*3%7)*.135})">
             <circle r="5.6" fill="url(#soap)" stroke="#d6ffff" stroke-width=".85"/>
             <path d="M-3.8 -.9Q-3.2 -3.4 -.8 -3.9" fill="none" stroke="#fff" stroke-width="1.45" stroke-linecap="round"/>
             <circle cx="2.8" cy="2.3" r=".85" fill="#ecffff"/>
           </g>
         </g>
       </g>`)}
      </g>
     </g>
     <g class="hot">${repeat(5,i=>`<path class="steam" d="M${45+i*26} 184q-10 -12 0-25t0-25t0-25t0-25t0-25" stroke="#ffe8c7" stroke-width="5" stroke-linecap="round" fill="none" style="animation-delay:-${i*.71}s"/>`)}</g>
     <path d="M20 171 95 46H130L40 196H20M54 196 144 46H154L64 196" opacity=".08" fill="#eaffff"/>
     <g class="clean">${star(48,85,1.3,1)+star(122,63,.85,0)+star(101,140,1.5,2)+star(151,113,.75,3)+star(49,159,.8,4)}</g>
   </g>
   <g class="door">
    <rect x="10" y="42" width="176" height="171" rx="4" fill="url(#steel)"/>
    <path d="M10 43H186" stroke="#f0fcff" stroke-width="2"/>
    <path d="M52 48H144L137 60H59Z" fill="url(#panel)"/>
    <path d="M57 50H139" stroke="#586b7c" stroke-width="2"/>
   </g>
   <path d="M11 213H185" stroke="#516578" stroke-width="2"/>
   <rect x="68" y="216" width="60" height="2.7" rx="1.2" fill="var(--led)"/>
   <g class="open-panel">
    <path d="M12 194H184L207 249Q210 255 202 257H-6Q-14 255-11 249Z" fill="#091725" opacity=".5"/>
    <path d="M12 192H184L207 242V249Q207 253 202 253H-6Q-11 253-11 249V242Z" fill="url(#rim)" stroke="#77899c" stroke-width="1.5"/>
    <path d="M12 191H184L207 241Q208 245 202 245H-6Q-12 245-11 241Z" fill="url(#steel)" stroke="#d9e7f2" stroke-width="1.6"/>
    <path d="M20 196H176L193 237H3Z" fill="#52667b" stroke="#faffff" stroke-width="2"/>
    <path d="M25 199H171L184 232H12Z" fill="url(#wire)" stroke="#374759" stroke-width="1.6"/>
    <path d="M36 203H160L169 227H27Z" fill="#a0b6c8" stroke="#e9f4fc" stroke-width="1.7"/>
    <path d="M65 206H124L127 223H62Z" fill="#4a6379" stroke="#d8e6ee" stroke-width="1.5"/>
    <path d="M69 209H98V219H67Z" fill="url(#rim)"/>
    <ellipse cx="112" cy="214" rx="8.5" ry="5.3" fill="url(#panel)" stroke="#b8d5ea"/>
    <path d="M54 245H142L136 250H60Z" fill="url(#panel)"/>
   </g>
   </g>
  </svg>`;
}
const specs = {
 progress:['Etapă • Progress','sensor','job_state','dishwasher_job_state'],
 machine_state:['Stare • Machine state','sensor','dishwasher_machine_state','operation_state'],
 running:['În funcțiune','binary_sensor'], progress_percent:['Progres (%)','sensor','progress_percentage','percentage'],
 completion_time:['Durată rămasă','sensor','remaining_time'], estimated_finish:['Ora finalizării','sensor','end_time'],
 cycle:['Program','select','dishwasher_cycle'], smart_control:['Smart Control','binary_sensor','remote_control'],
 child_lock:['Blocare copii','binary_sensor'], alarm_code:['Cod alarmă','sensor'],
 power:['Alimentare','switch'],start:['Start','button'],pause:['Pauză','button'], stop:['Stop','button'],
 auto_release_dry:['Deschidere automată la uscare','switch'],sanitize:['Igienizare','switch'],
 speed_booster:['Speed Booster','switch'],storm_wash:['Storm Wash+','switch','storm_wash_plus','stormwash'],
 wash_zone:['Zonă de spălare','select'],delay_start:['Pornire întârziată','number'],sound:['Sunet','switch'],
 water_consumption:['Apă','sensor','water_usage'],energy:['Energie','sensor','energy_consumption'],
 energy_saved:['Energie economisită','sensor'],drum_clean_due_in:['Cicluri până la curățare','sensor'],
 filter_status:['Stare filtru','sensor'],filter_usage:['Utilizare filtru','sensor'],diagnosis_status:['Diagnostic','sensor']
};
const keys=Object.keys(specs);
const norm = v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
const valid = s=>s!=null && !['','unknown','unavailable','undefined','necunoscut','indisponibil'].includes(norm(s));
const yes = s=>['on','true','1','active','run','running','connected','locked','ruleaza','conectat'].includes(norm(s));
const doorCode=v=>/^(dooraopened|dooraopen|dooropened|dooropen)$/.test(norm(v));
// Samsung can report DishA_Enable in the alarm list during a normal cycle.
// Match only the single notification so a combined alarm stays visible.
const dishNotice=v=>/^DishA_Enable$/i.test(String(v??'').trim());
const noAlarm=v=>!valid(v)||dishNotice(v)||['none','noalarm','noerror','normal','ok','clear','0','00','off','null','false'].includes(norm(v));
// A binary_sensor with device_class lock reports ON when UNLOCKED.
// Keep the usual "on = child lock engaged" for plain child-lock flags.
const lockState=(v,deviceClass)=>{
  if(deviceClass==='lock' && ['on','off'].includes(norm(v)))return norm(v)==='on'?'off':'on';
  return ['off','unlocked','false','0','disabled','descuiata','deblocat','dezactivat'].includes(norm(v))?'off':
  ['on','locked','true','1','enabled','incuiata','blocat','activat'].includes(norm(v))?'on':'unknown';
};
const remoteReady=v=>yes(v)||['enabled','available','ready'].includes(norm(v));
const number = s=>valid(s) && Number.isFinite(Number(String(s).replace(',','.')))? Number(String(s).replace(',','.')):null;
const names={delicate:'Delicat',delicates:'Delicat',auto:'Automat',automatic:'Automat',intensive:'Intensiv',heavy:'Intensiv',express:'Rapid',quick:'Rapid',normal:'Normal',eco:'Eco',ready:'Pregătită',bothracks:'Ambele coșuri',upperrack:'Coșul superior',lowerrack:'Coșul inferior',both:'Ambele coșuri',upper:'Coșul superior',lower:'Coșul inferior',rinse:'Clătire',prewash:'Prespălare',selfclean:'Autocurățare'};
const active = ['wash','rinse','dry','pre','run','drain','delay'];
const pad = n=>String(n).padStart(2,'0');
// A door notification is independent of the cycle underneath it.
function phase(s){
  if(doorCode(s.alarm_code))return 'door';
  if(!noAlarm(s.alarm_code))return 'error';
  if(doorCode(s.progress)||doorCode(s.machine_state))return 'door';
  return cyclePhase(s);
}
function cyclePhase(s){
  const job=norm(s.progress), mode=norm(s.machine_state);
  if(![s.machine_state,s.progress,s.running,s.power].some(valid))return 'offline';
  if(/^(error|fault|alarm)$/.test(mode)||/^(error|fault|alarm)$/.test(job))return 'error';
  if(valid(s.power)&&norm(s.power)==='off')return 'off';
  if(/paus|pauz/.test(mode+job))return 'pause';
  if(/^(finish(ed)?|complete(d)?|end(ed)?|done|finalizat|gata)$/.test(job)||/^(finish(ed)?|complete(d)?|end(ed)?|done)$/.test(mode))return 'done';
  if(/delay|schedul|rezerv|amanat/.test(job+mode))return 'delay';
  if(/^(off|stop(ped)?|idle|ready|inactive|standby|cancelled)$/.test(mode) || (norm(s.running)==='off' && !yes(mode)))return 'idle';
  if(/dry|uscare|airvent/.test(job))return 'dry';
  if(/rins|clatir|coldrinse|hotrinse/.test(job))return 'rinse';
  if(/prewash|prespal|soak/.test(job))return 'pre';
  if(/drain|evacu/.test(job))return 'drain';
  if(/wash|spal|cleaning/.test(job))return 'wash';
  if(yes(mode)||yes(s.running)||yes(job))return 'run';
  if(/^(none|idle|ready|stop|stopped|standby|inactive|off|waiting|standbyon)$/.test(job))return 'idle';
  if(norm(s.power)==='on'&&/^(waiting|standbyon|poweron)$/.test(mode))return 'idle';
  return 'offline';
}
function timeData(entities,h){
  const now=Date.now(); let mins=null,finish=null;
  for(const k of ['estimated_finish','completion_time']){
    const e=entities[k], v=e?.state;
    if(!valid(v))continue;
    const val=number(v),unit=e.attributes?.unit_of_measurement?.toLowerCase();
    if(val!==null){
      if(val>1e9)finish??=val<1e12?val*1000:val;
      else mins??=Math.ceil(val*({s:1/60,sec:1/60,h:60,hr:60,ms:1/60000}[unit]||1));
    }else if(/^\d{4}-\d\d-\d\d[T ]/.test(v)){
      const date=Date.parse(v);if(Number.isFinite(date))finish??=date;
    }else if(/^\d+:\d\d(:\d\d)?$/.test(v)&&k==='completion_time'){
      const [hours,m,sec=0]=v.split(':').map(Number);mins??=hours*60+m+Math.ceil(sec/60);
    }else if(/^\d+\s*(m|min)$/.test(v))mins??=parseInt(v,10);
  }
  if(finish!==null&&finish>=now-60000)mins=Math.max(0,Math.ceil((finish-now)/60000));
  else finish=null;
  if(mins===null||mins<0||mins>5999)return {};
  if(finish===null){
    const changed=Date.parse(entities.completion_time?.last_changed||'');
    finish=(Number.isFinite(changed)&&changed<=now&&now-changed<60000?changed:now)+mins*60000;
  }
  let end;
  try {end=new Intl.DateTimeFormat('ro-RO',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:h.locale?.time_zone==='local'?undefined:h.config?.time_zone}).format(finish);}
  catch{end=new Date(finish).toTimeString().slice(0,5);}
  return {mins,end};
}
  const lang = h => /^ro([-_]|$)/i.test(h?.language || h?.locale?.language || '') ? 'ro' : 'en';
  const language = (h,profile) => ['ro','en'].includes(profile?.language) ? profile.language : lang(h);
  const translate = (h, key, profile) => language(h,profile) === 'ro' && Object.hasOwn(RO,key) ? RO[key] : key;
  const pretty = value => String(value ?? '—').replaceAll('_',' ').replace(/^./, c => c.toUpperCase());
  const available = s => s && !['unavailable','unknown'].includes(s.state);
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  function profiles(config) {
    const {dishwashers = [], ...first} = config;
    const items = (dishwashers || []).map(item => typeof item === 'string' ? {entity:item} : item);
    if (first.entity) items.unshift(first);
    return items;
  }
  function appearance(profile) {
    return {
      theme:themes.includes(profile.theme) ? profile.theme : 'vantis',
      size:sizes.includes(profile.size) ? profile.size : 'medium',
      language:['en','ro'].includes(profile.language) ? profile.language : 'auto',
      show_title:profile.show_title !== false, compact:profile.compact===true
    };
  }
  function dishwasherName(h, profile, index) {
    return profile.name || h?.devices?.[h?.entities?.[profile.entity]?.device_id]?.name_by_user || translate(h,'Dishwasher',profile)+' '+(index+1);
  }
const captions=['Stage','Machine state','Running','Progress','Remaining','Finish','Program','Smart Control','Child lock','Alarm code','Power','Start','Pause','Stop','Auto release dry','Sanitize','Speed Booster','Storm Wash+','Wash zone','Delay start','Sound','Water','Energy','Energy saved','Cycles until cleaning','Filter status','Filter usage','Diagnosis'];
const fieldKey=k=>k==='progress'?'entity':k==='progress_percent'?'progress_entity':k+'_entity';
const fields={},labels={};
const RO={
 'Compact view':'Mod compact','Show only during a cycle':'Afișează doar în timpul ciclului',
 'Expand card':'Extinde cardul','Collapse card':'Restrânge cardul',
 'Tap the compact card for controls.':'Atinge cardul compact pentru a vedea comenzile.',
 'All profiles show pauses, delays, an open door and alarms.':'Toate profilurile afișează pauzele, pornirea amânată, ușa deschisă și alarmele.',
 'Dishwasher':'Mașină de spălat vase','Edit dishwasher':'Editează mașina','Add dishwasher':'Adaugă mașină','Remove dishwasher':'Elimină mașina',
 'Select a dishwasher entity':'Alege senzorul Progress','Select a dishwasher to save this profile.':'Alege senzorul Progress pentru a salva profilul.',
 'Already added':'Deja adăugată','Card settings':'Setări card',Appearance:'Aspect',Entities:'Entități',Diagnostics:'Diagnostic',Labels:'Etichete',
 'Leave empty to use the default label.':'Lasă câmpul gol pentru eticheta implicită.',Title:'Titlu','Show title':'Afișează titlul',Language:'Limbă','Card size':'Dimensiune card',
 Small:'Mic',Medium:'Mediu',Large:'Mare',Theme:'Temă',Auto:'Automat',Add:'Adaugă',Cancel:'Renunță',Confirm:'Confirmă',Close:'Închide',
 Settings:'Setări',Controls:'Comenzi',Device:'Dispozitiv',Animations:'Animații','Read only':'Doar afișare','Auto-detect entities':'Detectare automată',
 'Fill from device':'Completează de pe dispozitiv','Entities added':'Entități adăugate','No additional matches':'Nicio potrivire suplimentară',
 'Only unique matches on the same device are detected.':'Se detectează doar potriviri unice de pe același dispozitiv.',
 'Progress • stage sensor':'Progress • senzorul etapei','Use the percentage sensor here.':'Alege aici senzorul Progress percent.',
 'Select the Progress sensor':'Alege senzorul Progress','No data':'Nu există date','No confirmation after 12 s':'Fără confirmare după 12 s',
 'Command failed':'Comanda a eșuat','Start program?':'Pornești programul?','Resume program?':'Reiei programul?',Resume:'Reluare',
 'Stop program?':'Oprești programul?','Turn on?':'Pornești mașina?','Turn off?':'Oprești mașina?',On:'Activat',Off:'Dezactivat',
 'Reported totals':'Totaluri raportate','Smart Control disconnected':'Smart Control deconectat',Connected:'Conectat',Disconnected:'Deconectat',
 Locked:'Blocat',Unlocked:'Deblocat',None:'Niciunul',Unavailable:'Indisponibilă',Unknown:'Necunoscut',Ready:'Pregătită',
 'Program options':'Opțiuni program','Choose a stage sensor in the editor.':'Alege senzorul Progress în editor.',
 'Changing the main sensor clears manual assignments.':'Schimbarea senzorului principal șterge asocierile manuale.',
 'Controls unavailable':'Comenzi indisponibile','Device status':'Starea mașinii'
};
keys.forEach((k,i)=>{
  const label=captions[i];
  fields[fieldKey(k)]=[i===0?'Progress • stage sensor':label,specs[k][1]];
  RO[label]=specs[k][0];
  labels[k==='progress_percent'?'progress':k==='progress'?'stage':k]=label;
});
RO.Progress='Progres';RO.Stage='Etapă';RO['Machine state']='Stare';RO.Remaining='Timp rămas';RO.Finish='Finalizare';
const phases={off:'Powered off',idle:'Ready',wash:'Washing',rinse:'Rinsing',dry:'Drying',pause:'Paused',done:'Finished',error:'Alarm',offline:'Unavailable',delay:'Delayed start',pre:'Prewash',run:'Running',drain:'Draining'};
Object.values(phases).forEach((v,i)=>RO[v]=['Oprită','Pregătită','Spălare','Clătire','Uscare','Pauză','Finalizat','Alarmă','Indisponibilă','Pornire amânată','Prespălare','În funcțiune','Evacuare'][i]);
phases.door='Door open';
RO['Door open']='Ușă deschisă';
RO['Information']='Informare';
Object.assign(RO,{
  'Controls are disabled in the editor.':'Comenzile sunt inactive în editor.',
  'Read-only mode is on.':'Este activat modul „Doar afișare”.',
  'Waiting for the dishwasher.':'Se așteaptă răspunsul mașinii.',
  'Child lock is on.':'Blocarea pentru copii este activă.',
  'Check the child lock sensor.':'Verifică senzorul de blocare pentru copii.',
  'Check the Smart Control sensor.':'Verifică senzorul Smart Control.',
  'Enable Smart Control on the dishwasher.':'Activează Smart Control pe mașină.',
  'Close the door before starting.':'Închide ușa înainte de pornire.',
  'Switch the dishwasher on first.':'Pornește mai întâi alimentarea.',
  'Check the stage and machine state sensors.':'Verifică senzorii Progress și Machine state.',
  'Check the dishwasher alarm.':'Verifică alarma mașinii.',
  'A cycle is in progress.':'Un program este în desfășurare.',
  'No active cycle.':'Nu există un program activ.',
  'No options reported.':'Nu sunt disponibile opțiuni.',
  'Check the assigned entity.':'Verifică entitatea asociată.',
  'Entity unavailable.':'Entitate indisponibilă.',
  'Entity state unknown.':'Starea entității este necunoscută.',
  'Scroll down':'Derulează în jos','Scroll up':'Derulează în sus',
  'Control status':'Starea comenzilor',
  'Visible in Diagnostics':'Afișare în Diagnostic',
  'Technical details':'Detalii tehnice',
  'Show entity IDs, device classes and raw states.':'Afișează ID-urile entităților, clasele și valorile brute.',
  'Choose rows to display. Hiding a row keeps the entity active.':'Alege rândurile vizibile. Entitățile ascunse rămân active.',
  'Show all':'Arată tot','Hide all':'Ascunde tot',
  'Sensor readings':'Valori senzori','Sensor assignments':'Asociere senzori',
  'Available':'Disponibilă',
  'Not assigned':'Neasociată',
  'Check the controls in Settings.':'Verifică starea comenzilor în Setări.'
});
const statusKeys=['power','start','pause','stop'];
const hiddenRows=profile=>new Set(Array.isArray(profile.hidden_diagnostics)?profile.hidden_diagnostics:[]);
const diagnostic=['smart_control','child_lock','alarm_code',...keys.slice(21)];
const program=['cycle','wash_zone','delay_start','auto_release_dry','sanitize','speed_booster','storm_wash','sound'];
function discover(h,c,force=false){
  const reg=h?.entities||{}, device=reg[c.entity]?.device_id;
  const ids=device && (force||c.auto_detect!==false) ? Object.keys(reg).filter(id=>reg[id].device_id===device&&h.states[id]&&id!==c.entity) : [];
  const result={progress:c.entity};
  for(const k of keys.slice(1)){
    if(c[fieldKey(k)]){
      const chosen=c[fieldKey(k)];
      result[k]=chosen;
      continue;
    }
    const [,domain,...aliases]=specs[k], candidates=[k,...aliases];
    const found=ids.filter(id=>id.startsWith(domain+'.') && candidates.some(s=>
      id.endsWith('_'+s) || norm(reg[id].translation_key)===norm(s) ||
      norm(reg[id].original_name)===norm(s) || norm(h.states[id].attributes?.friendly_name)===norm(s)));
    if(found.length===1)result[k]=found[0];
  }
  return result;
}
  const css = `
    :host {display:block; container-type:inline-size}
    * {box-sizing:border-box}
    [hidden] {display:none!important}
    .deck {
      --ink:#eef5ff; --sub:#a4b7ce; --line:#ffffff19; --surface:#182638;
      --base:#0c1421; --accent:#8dbfff; --mint:#84e5bb; --glow:#2277c738;
      font:14px/1.35 var(--primary-font-family,system-ui,sans-serif);
    }
    ha-card {
      display:block; --pad:17px; --stage:clamp(128px,43cqw,180px); --rest:84px; --robot:46%;
      --main:58px; --side:42px; --title:18px; --num:19px; --gap:13px;
      position:relative; padding:var(--pad); border-radius:22px; border:1px solid var(--line);
      color:var(--ink); background:var(--vantis-background,linear-gradient(155deg,#162233,#0a111c 75%));
      font:14px/1.35 var(--primary-font-family,system-ui,sans-serif); overflow:hidden;
      box-shadow:0 6px 22px #0002; font-variant-numeric:tabular-nums; overflow-wrap:anywhere;
    }
    :host([data-theme=classic]) .deck {
      --ink:var(--primary-text-color,#202834); --sub:var(--secondary-text-color,#526174);
      --line:var(--divider-color,#8593a044); --base:var(--card-background-color,#fff);
      --surface:var(--secondary-background-color,#edf2f6); --accent:var(--primary-color,#1475ac);
      --mint:var(--success-color,#16835d); --glow:#2792d426;
    }
    :host([data-theme=classic]) ha-card {
      background:var(--ha-card-background,var(--base)); box-shadow:var(--ha-card-box-shadow,none);
      border-radius:var(--ha-card-border-radius,14px)
    }
    :host([data-theme=noctis]) .deck {
      --base:var(--card-background-color,#202b3d); --ink:var(--primary-text-color,#e0e9fa);
      --sub:var(--secondary-text-color,#aabbd0); --surface:var(--secondary-background-color,#2c3b50);
      --line:var(--divider-color,#36465d); --accent:var(--primary-color,#82aaff); --mint:var(--accent-color,#85dfc7);
    }
    :host([data-theme=noctis]) ha-card {
      background:var(--ha-card-background,var(--base)); border-radius:var(--ha-card-border-radius,18px)
    }
    :host([data-size=small]) ha-card {
      --pad:12px; --stage:clamp(104px,34cqw,142px); --rest:62px; --robot:40%;
      --main:48px; --side:38px; --title:16px; --num:16px; --gap:9px
    }
    :host([data-size=large]) ha-card {
      --pad:21px; --stage:clamp(166px,54cqw,242px); --rest:112px; --robot:52%;
      --main:70px; --side:50px; --title:21px; --num:22px; --gap:17px
    }
    header,.battery,.status,.last-clean,.toolbar,.row,.picker-trigger,.picker-option,.volume {
      display:flex; align-items:center; gap:7px; justify-content:space-between
    }
    header>div,.row>* {min-width:0}
    h2,h3 {font-size:var(--title); letter-spacing:-.025em; font-weight:600; line-height:1.25; margin:0}
    h2 {margin-bottom:4px}
    .status {color:var(--accent); justify-content:start; font-size:13px}
    .status:before {content:''; width:6px; height:6px; border-radius:50%; background:currentColor; flex:none}
    .battery {color:var(--mint); gap:4px; font-size:13px; font-weight:600; max-width:48%}
    ha-icon {--mdc-icon-size:20px; flex:none; display:inline-flex; align-items:center; justify-content:center}
    .scene {position:relative; overflow:hidden; display:grid; place-items:center; height:var(--stage)}
    /* Fade in screen space so the perspective transform never clips the horizon. */
    .floor {
      position:absolute; inset:0; pointer-events:none; overflow:hidden;
      background:radial-gradient(ellipse at 50% 63%,var(--glow),transparent 68%);
      mask-image:radial-gradient(ellipse 50% 48% at 50% 52%,#000 26%,#0009 60%,transparent 100%)
    }
    .grid {
      position:absolute; inset:-155% -115% -163%; color:var(--accent); opacity:.29;
      background:linear-gradient(currentColor 1px,transparent 1px),linear-gradient(90deg,currentColor 1px,transparent 1px);
      background-size:32px 32px; transform:perspective(310px) rotateX(68deg);
      mask-image:linear-gradient(transparent 0%,#0002 15%,#000 48%)
    }
    button {-webkit-appearance:none; appearance:none; -webkit-tap-highlight-color:transparent;
      background:var(--surface); color:var(--ink); font:inherit; border:1px solid var(--line);
      border-radius:12px; padding:0 11px; cursor:pointer; min-height:38px; touch-action:manipulation}
    button > * {pointer-events:none}
    button:disabled {opacity:.4; cursor:default}
    button:hover:not(:disabled),button:focus-visible {border-color:var(--accent)}
    button:focus-visible,input:focus-visible {outline:2px solid var(--accent); outline-offset:-2px}
    .stats,.controls {display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; text-align:center}
    .stats {margin:var(--gap) 0; grid-template-rows:auto auto; row-gap:3px}
    .stats small {align-self:end; font-size:11px; letter-spacing:.04em; color:var(--sub); text-transform:uppercase}
    .stats strong {font-weight:550; letter-spacing:-.025em; font-size:var(--num)}
    .progress {margin:0 6px var(--gap)}
    .progress-heading {display:flex; align-items:baseline; justify-content:space-between;
      gap:10px; margin-bottom:6px; font-size:12px; color:var(--sub)}
    .progress-heading strong {font-weight:600; color:var(--ink)}
    .track {height:5px; background:var(--surface); border-radius:8px; overflow:hidden}
    .fill {height:100%; background:linear-gradient(90deg,var(--accent),var(--mint)); border-radius:inherit}
    @media(prefers-reduced-motion:no-preference) {.fill {transition:width .4s ease}}
    .multiple .front {touch-action:pan-y pinch-zoom; user-select:none; -webkit-user-select:none}
    .dishwasher-nav {display:flex; justify-content:center; flex-wrap:wrap; gap:5px;
      padding:5px; border-radius:16px; background:var(--base); border:1px solid var(--line); margin-top:7px}
    .dishwasher-nav button {flex:1 1 auto; max-width:100%; overflow-wrap:anywhere; color:var(--sub);
      border:1px solid transparent; background:transparent; min-height:36px; padding:6px 12px; font-size:13px}
    .dishwasher-nav button[aria-pressed=true] {background:var(--surface); color:var(--ink);
      border-color:var(--accent); font-weight:600}
    .dishwasher-nav button[aria-pressed=true]::before {content:''; display:inline-block; margin-right:7px;
      width:6px; height:6px; vertical-align:2px; background:var(--accent); border-radius:50%}
    .controls {place-items:center; --diameter:min(var(--main),22cqw); --secondary:min(var(--side),16cqw);
      grid-template-columns:1fr var(--diameter) var(--diameter) 1fr; gap:clamp(4px,2.4cqw,14px)}
    .controls.triple {margin-top:var(--gap); grid-template-columns:1fr var(--diameter) 1fr}
    .stop ha-icon {--mdc-icon-size:calc(var(--main)*.43)}
    @container (max-width:320px) {.controls {gap:4px}}
    .controls button,.close {display:grid; place-items:center; width:var(--secondary,var(--side)); height:var(--secondary,var(--side)); padding:0}
    .controls .main,.controls .stop {width:var(--diameter); height:var(--diameter); border-radius:50%; overflow:hidden}
    .controls .main {border:2px solid var(--accent);
      color:var(--accent); box-shadow:0 0 17px var(--glow)}
    .main ha-icon {--mdc-icon-size:calc(var(--main)*.5)}
    .panel {position:absolute; inset:0; display:flex; flex-direction:column; padding:var(--pad); z-index:2}
    .toolbar {flex:none; padding-bottom:9px; border-bottom:1px solid var(--line)}
    .version {font-size:11px; color:var(--sub); margin-right:auto}
    .sections {display:flex; gap:5px; padding:6px 0}
    .sections button {flex:1; min-height:32px; font-size:12px}
    .sections [aria-pressed=true] {border-color:var(--accent); color:var(--accent); background:var(--glow)}
    .viewport{position:relative;min-height:0;flex:1}
    .scroll {position:absolute;inset:0;scrollbar-width:none;overflow:auto; overscroll-behavior:contain; min-height:0; padding:3px 4px 8px}
    .row {display:grid; grid-template-columns:minmax(0,1fr) minmax(0,54%); min-height:50px; font-size:13px; gap:8px}
    .scroll::-webkit-scrollbar{display:none}
    .viewport .scroll{padding-right:26px}
    .rail{pointer-events:none;position:absolute;right:0;top:6px;bottom:40px;width:4px;border-radius:4px;background:var(--line)}
    .rail i{position:absolute;left:0;right:0;background:var(--accent);border-radius:4px}
    .page-arrow{position:absolute;right:-11px;bottom:0;display:grid;place-items:center;width:34px;height:34px;padding:0;border-radius:50%;background:var(--surface);color:var(--accent);box-shadow:0 2px 6px #0002}
    .page-arrow.up svg{transform:rotate(180deg)}
    .picker-trigger,.picker-option {width:100%; text-align:left; font-size:13px}
    .picker-trigger[aria-expanded=true] {border-color:var(--accent)}
    .picker-menu {position:fixed; inset:auto; margin:0; box-sizing:border-box; width:180px; padding:5px;
      color:var(--ink); background:var(--base); border:1px solid var(--line); border-radius:14px;
      overflow:auto; overscroll-behavior:contain; box-shadow:0 12px 32px #0005; z-index:10000}
    .picker-menu:not(.shown) {display:none}
    .picker-option {border-color:transparent; background:transparent; min-height:42px}
    .picker-option[aria-pressed=true],.lock[aria-pressed=true] {background:var(--surface); color:var(--accent); border-color:var(--accent)}
    .volume input {min-width:0; width:100%; margin:0; accent-color:var(--accent)}
    .empty {color:var(--sub); text-align:center; font-size:13px}
    button:active:not(:disabled) {background:var(--glow); border-color:var(--accent)}
    @media(prefers-reduced-motion:no-preference) {
      button {transition:transform .12s,background-color .12s,border-color .12s}
      button:active:not(:disabled) {transform:scale(.94)}
    }
    [aria-busy=true] {position:relative; cursor:progress; border-color:var(--accent)}
    button[aria-busy=true] {opacity:1; background:var(--glow); color:transparent}
    button[aria-busy=true]>* {visibility:hidden}
    [aria-busy=true]::after {
      content:''; position:absolute; inset:0; margin:auto; width:16px; height:16px;
      border:2px solid var(--accent); border-right-color:transparent; border-radius:50%;
      animation:spin .72s linear infinite
    }
    .volume[aria-busy=true]::after {margin-right:0}
    .volume[aria-busy=true] output {visibility:hidden}
    @keyframes spin {to {transform:rotate(360deg)}}
    .notice {position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%)}
    .error-text {font-size:12px; color:var(--ink); position:absolute; bottom:5px; inset-inline:8px;
      z-index:3; padding:9px; border:1px solid #e86b79; border-radius:10px; background:var(--base); margin:0}
    .error-text:empty {display:none}
    @container (max-width:320px) {ha-card {padding:12px} .stats small {font-size:10px} .stats strong {font-size:16px}}
.door{transform:translateY(191.8px) scaleY(.1);transition:transform .8s cubic-bezier(.27,.75,.22,1)}
:is([data-phase=off],[data-phase=idle],[data-phase=offline],[data-phase=config],[data-phase=delay]) .door{transform:none}
.wet,.hot,.clean{display:none}
:is([data-phase=wash],[data-phase=rinse],[data-phase=pre]) .wet,[data-phase=dry] .hot,[data-phase=done] .clean{display:block}
.jets{animation:move 2s ease-in-out infinite alternate}
.spray{stroke-dasharray:12 6 3 6;animation:jet .58s linear infinite}
[data-phase=rinse] .spray{stroke-dasharray:20 7;animation-duration:.3s}
.suds{display:none}
[data-phase=wash] .suds{display:block}
.foam{animation:foam 2.4s ease-in-out infinite alternate}
@keyframes foam{from{transform:translate(-3px,1.8px)}to{transform:translate(3px,-1.8px)}}
.bubble{animation:bubble 2.4s linear infinite}
.steam{stroke-dasharray:28 45;animation:heat 3s ease-in-out infinite}
.twinkle{transform-origin:0 0;animation:sparkle 2.7s ease-in-out infinite}
@keyframes jet{to{stroke-dashoffset:-54}}
@keyframes move{from{transform:translateX(-11px)}to{transform:translateX(11px)}}
@keyframes bubble{
  0%{opacity:0;transform:translate(0,3px) scale(.25)}
  15%{opacity:.96;transform:translate(-3px,-7px) scale(.78)}
  48%{transform:translate(4px,-29px) scale(.94)}
  86%{opacity:.96;transform:translate(-2px,-54px) scale(1)}
  100%{opacity:0;transform:translate(1px,-62px) scale(1.35)}
}
@keyframes heat{0%{stroke-dashoffset:73;opacity:0}50%{opacity:.85}100%{stroke-dashoffset:-73;opacity:0}}
@keyframes sparkle{0%,100%{opacity:.2;transform:scale(.45)}50%{opacity:1;transform:scale(1.1)}}
@keyframes sweep{0%{transform:translateX(-100%)}75%,100%{transform:translateX(100%)}}
.static *, .static *:after{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){*,*:after{animation:none!important;transition:none!important}}
    .front{--tub:#177bac;--led:#79eaff;--signal:var(--accent)}
    .front[data-phase=rinse]{--tub:#118d8c;--led:#62ffed;--signal:var(--mint)}
    .front[data-phase=dry]{--tub:#c37741;--signal:#ffb660;--led:#ffcf80}
    .front[data-phase=pause],.front[data-phase=delay]{--signal:#ffb660;--led:#ffcf80;--tub:#3d5a74}
    .front[data-phase=done]{--tub:#14846f;--led:#95ffcf;--signal:var(--mint)}
    .front[data-phase=door]{--tub:#47667e;--led:#c9e6fb;--signal:var(--accent)}
    .assembly{transform-origin:98px 6px;transition:transform .48s ease}
    .open-panel{transform-origin:98px 192px;transform:scaleY(0);opacity:0;
      transition:transform .46s ease,opacity .16s ease;pointer-events:none}
    .front[data-phase=door] .assembly{transform:scale(.88)}
    .front[data-phase=door] .door{transform:translateY(211px) scaleY(.009);opacity:0;transition:transform .32s ease,opacity .12s .23s}
    .front[data-phase=door] .open-panel{transform:scaleY(1);opacity:1;transition-delay:.22s}
    .front[data-phase=door] .floor{opacity:.42}
    .front[data-phase=door] .mini-stage{white-space:normal}
    .front[data-phase=error]{--signal:#fd7882;--led:#ff8989;--tub:#962040}
    .front:is([data-phase=off],[data-phase=offline]){--signal:var(--sub);--led:#607589}
    :host([data-theme=classic]) .front{--signal:var(--accent)}
    .status{color:var(--signal)}
    .battery{flex:none}
    .battery.dim{color:var(--sub)}
    .scene{margin:4px 0; height:calc(var(--stage)*1.12)}
    .scene .machine{position:absolute;inset:0;height:100%;width:100%;filter:drop-shadow(0 6px 7px #0004)}
    .floor{inset:45% 0 0;mask-image:radial-gradient(ellipse 52% 50% at 50% 50%,#000 26%,#0008 64%,transparent 100%)}
    .scene{mask-image:linear-gradient(to bottom,#000 88%,#000d 94%,transparent 100%)}
    .scene .machine{height:94%}
    .scene:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 54% 48% at 50% 52%,var(--glow),transparent 100%)}
    .rest .scene{height:calc(var(--rest)*1.18)}
    .rest .summary{text-align:center;color:var(--sub);font-size:13px;margin:6px 0 var(--gap)}
    .stats{grid-template-columns:repeat(var(--count,3),minmax(0,1fr));row-gap:2px}
    .stats strong{align-self:center}
    .controls{grid-template-columns:1fr var(--diameter) var(--diameter) 1fr}
    .controls.triple{grid-template-columns:1fr var(--diameter) 1fr}
    .controls.pair{grid-template-columns:1fr 1fr}
    .controls.single{grid-template-columns:1fr}
    .controls .main svg,.controls .stop svg{width:calc(var(--main)*.46);height:calc(var(--main)*.46)}
    .controls .power.on,.row .on{color:var(--mint)}
    .controls button{min-height:0}
    svg:not(.machine){width:21px;height:21px;flex-shrink:0}
    .battery svg{width:18px;height:18px}
    .control-hint{margin:10px 0 0;text-align:center;color:var(--sub);font-size:12px;line-height:1.45}
    .compact .control-hint{display:none}
    .control-reason{font-size:12px;color:var(--sub);margin:2px 0 9px;overflow-wrap:anywhere}
    .control-caption{display:block;color:var(--ink);font-weight:550;margin-top:8px}
    .scroll .explain{margin:0 0 10px;padding:8px 10px;background:var(--surface);border-radius:10px;font-size:13px}
    .panel{background:var(--base);border-radius:inherit}
    .row{border-bottom:1px solid var(--line);padding:4px 0}
    .row strong{text-align:right;font-weight:550}
    .volume input[type=range]{height:42px;padding:0;cursor:pointer;touch-action:pan-y;background:transparent}
    .volume input:disabled{opacity:.5;cursor:default}
    .volume output{min-width:3.2em;white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}
    .row button{overflow-wrap:anywhere;min-width:0}
    .prompt{position:absolute;inset:0;display:grid;place-content:center;background:var(--base);padding:14px;z-index:4;text-align:center;gap:12px}
    .prompt .yes{border-color:var(--accent);color:var(--accent)}
    .prompt div{display:flex;gap:10px;justify-content:center}
    .prompt small,.muted{color:var(--sub)}
    .picker-menu button{overflow-wrap:anywhere}
    .fill{position:relative;overflow:hidden}
    .running .fill:after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 25%,#ffffff66,transparent 75%);animation:sweep 3.2s ease infinite}
    @container(max-width:325px){.battery span{display:none}.scene{height:var(--stage)}.stats strong{font-size:15px}}
    .front:not([data-phase=off],[data-phase=idle],[data-phase=offline],[data-phase=delay]) .door path:nth-child(3){transform:translateY(-56px) scaleY(2.4)}
    .front:not([data-phase=off],[data-phase=idle],[data-phase=offline],[data-phase=delay]) .door path:last-child{display:none}
    .front .scene{isolation:isolate}
    .deck{min-width:0}
    .controls.single,.controls.pair{display:flex;align-items:center;justify-content:space-evenly}
    .controls.single .settings{margin:auto}
    .prompt small{overflow-wrap:anywhere}
    [data-zone=upper] .wet .lower,[data-zone=lower] .wet .upper{display:none}
    .stats strong{font-size:min(var(--num),4.6cqw)}
    @container(max-width:350px){.stats strong{font-size:max(13px,4.3cqw)}}

    /* One period of each repeating wave travels across the clipped basin. */
    .swell-back{animation:backwater 3.6s linear infinite}
    .swell-front{animation:waterline 2.4s linear infinite}
    .glints{animation:glint 1.8s ease-in-out infinite alternate}
    @keyframes backwater{to{transform:translateX(72px)}}
    @keyframes waterline{to{transform:translateX(-56px)}}
    @keyframes glint{from{opacity:.4;transform:translateX(-5px)}to{opacity:.95;transform:translateX(6px)}}
    :host([hidden]){display:none!important}
    .shrink{padding:0;min-width:36px;min-height:36px;display:grid;place-items:center;flex:none}
    .shrink svg{transform:rotate(180deg)}
    .indicators{display:flex;align-items:center;gap:8px;justify-content:flex-end}
    .indicators .battery{max-width:none}
    @container(max-width:390px){.indicators:has(.shrink:not([hidden])) .battery span{display:none}}
    ha-card.compact{padding:10px 17px 10px 11px;border-radius:20px}
    .compact .front{display:grid;align-items:center;grid-template-columns:clamp(43.2px,15.2cqw,60.8px) minmax(0,1fr);gap:clamp(9px,3.8cqw,18px)}
    .compact .front::before{content:'';position:absolute;inset:0;pointer-events:none;
      background:radial-gradient(ellipse 42% 140% at 11% 60%,var(--glow),transparent 82%)}
    .compact .scene{height:clamp(52.8px,18.4cqw,70.4px);margin:0;overflow:visible}
    .compact .scene{mask-image:none}
    .compact .floor,.compact .scene:before,.compact header,.compact .summary,
    .compact .stats,.compact .controls,.compact .progress{display:none}
    .compact .machine{height:100%;filter:drop-shadow(0 3px 4px #0004)}
    .mini-info{min-width:0;position:relative;display:grid;align-items:center;
      grid-template-columns:minmax(0,1fr) auto;column-gap:8px;row-gap:5px}
    .mini-name{grid-column:1;font-size:clamp(14px,4.25cqw,17px);font-weight:620;letter-spacing:-.025em;line-height:1.28}
    .mini-name,.mini-stage{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .mini-metrics{grid-column:1;display:flex;align-items:center;gap:9px;min-width:0;
      font-size:clamp(12px,3.45cqw,14px);line-height:1.4;color:var(--sub)}
    .mini-stage{display:flex;align-items:center;gap:6px;color:var(--signal);font-weight:560}
    .mini-stage:before{content:'';width:6px;height:6px;flex:none;border-radius:50%;background:currentColor}
    .mini-stage span{overflow:hidden;text-overflow:ellipsis}
    .mini-time{display:flex;align-items:center;gap:5px;flex:none;white-space:nowrap}
    .mini-time svg{width:14px;height:14px}
    .mini-value{grid-area:1/2/3/3;color:var(--ink);font-weight:620;letter-spacing:-.045em;
      font-size:clamp(25px,8cqw,34px);line-height:1.1}
    .mini-value small{font-size:.57em;letter-spacing:-.01em;color:var(--mint);margin-left:2px}
    .mini-line{grid-column:1/-1;height:6px;border-radius:8px;background:var(--line);margin-top:7px;position:relative}
    .mini-line .fill{background:linear-gradient(90deg,#489cff 0%,#66d5ed 60%,#84e5bb 100%)}
    .mini-line .tip{position:absolute;top:50%;transform:translate(-50%,-50%);border-radius:50%;
      width:8px;height:8px;background:#caffea;box-shadow:0 0 8px #61f5c69e}
    @media(prefers-reduced-motion:no-preference){.tip{transition:left .4s ease}}
    .front:is([data-phase=dry],[data-phase=pause]) .mini-line .fill{background:linear-gradient(90deg,#f09656,#ffce85)}
    .front:is([data-phase=dry],[data-phase=pause]) .tip{background:#ffdfb4;box-shadow:0 0 7px #f6a64f99}
    .front:is([data-phase=dry],[data-phase=pause]) .mini-value small{color:var(--signal)}
    :host([data-theme=classic]) .mini-line .fill{background:linear-gradient(90deg,var(--accent),var(--mint))}
    .mini-open{position:absolute;inset:0;z-index:1;background:transparent;border:0;border-radius:inherit;width:100%;height:100%;padding:0;touch-action:pan-y pinch-zoom}
    .mini-open:hover{background:#91bdff08}
    .mini-open:active:not(:disabled){transform:none;background:var(--glow)}
    @container(max-width:325px){
      ha-card.compact{padding:9px 12px 9px 8px}
      .compact .front{gap:9px;grid-template-columns:39.2px minmax(0,1fr)}
      .mini-info{column-gap:4px;row-gap:4px}
      .mini-metrics{gap:7px}.mini-name{font-size:13px}
      .mini-value{font-size:23px}.mini-line{margin-top:5px;height:5px}
    }
    @container(max-width:280px){
      .mini-metrics{grid-column:1/-1}.mini-value{grid-row:1;font-size:19px}
      .mini-name{font-size:12px}.mini-time svg{display:none}
    }
    @container(max-width:215px){
      .compact .front{grid-template-columns:1fr}.compact .scene{display:none}
    }

`;
class VantisDishwasherCard extends HTMLElement {
  static getConfigElement(){return document.createElement('vantis-dishwasher-editor');}
  static getStubConfig(h){
    const hits=Object.keys(h?.states||{}).filter(id=>/^sensor\..*(dishwasher|spalat_vase).*_(progress|job_state)$/.test(id));
    return hits.length===1?{entity:hits[0]}:{};
  }
  getCardSize(){return this.hidden?0:Math.ceil((this.offsetHeight||(this.isMini?100:400))/50);}
  get isMini(){return this.config?.compact===true&&!this.expanded;}
  get connectedWhileHidden(){return true;}
  get preview(){return !!this._preview;}
  set preview(v){this._preview=yes(v);this.refresh(true);}
  showCard(visible){
    if(!!this.hidden===!visible)return;
    this.hidden=!visible;
    this.dispatchEvent(new CustomEvent('card-visibility-changed',{detail:{value:visible},bubbles:true,composed:true}));
  }
  toggleView(open){
    if(!this.config.compact)return;
    this.expanded=open;
    this.refresh(true);
    this.q(open?'.shrink':'.mini-open').focus({preventScroll:true});
  }
  getGridOptions(){return {columns:12,rows:'auto'};}
  setConfig(c){
    if(c.dishwashers!=null && !Array.isArray(c.dishwashers))throw Error('dishwashers must be a list');
    const list=profiles(c);
    if(list.some(p=>!/^sensor\.\w+$/.test(p?.entity)))throw Error('Select a Progress sensor');
    if(new Set(list.map(p=>p.entity)).size!==list.length)throw Error('Duplicate dishwasher');
    if(!list.length)list.push(c);
    this.activeOnly=c.active_only===true;
    this.profiles=list.map(p=>({...appearance(c),...p,read_only:yes(p.read_only)}));
    this.activate(Math.max(0,list.findIndex(p=>p.entity===this.config?.entity)));
  }
  activate(index){
    if(this.shadowRoot)this.closeMenu();
    clearTimeout(this._errorTimer);
    this.expanded=false;
    this._index=index;
    this.config=this.profiles[index];
    const {theme,size}=appearance(this.config);
    this.dataset.theme=theme;this.dataset.size=size;
    this.registry=null;this.last=null;this.panelKey=null;this.asking=null;this.section='program';
    if(!this.shadowRoot)this.attachShadow({mode:'open'});
    this.render();this.refresh(true);
  }
  q(s){return this.shadowRoot.querySelector(s);}
  tr(v){return translate(this._hass,v,this.config);}
  label(k){
    const key=k==='progress_percent'?'progress':k==='progress'?'stage':k;
    return String(this.config[key+'_label']??'').trim()||this.tr(labels[key]);
  }
  option(v,k){
    // LocalThings cycle codes vary by model. Ask HA to translate the actual option.
    let label=v;
    if(k==='cycle'||k==='wash_zone'){
      try{
        const translated=this._hass?.formatEntityState?.(this.last[k],v);
        if(valid(translated)&&norm(translated)!==norm(v))label=translated;
      }catch{ /* HA may still be loading entity translations. */ }
    }
    const ro=language(this._hass,this.config)==='ro';
    if(k==='wash_zone'){
      const zone={onon:['Ambele coșuri','Both racks'],onoff:['Coșul superior','Upper rack only'],offon:['Coșul inferior','Lower rack only']}[norm(v)];
      if(zone)return zone[ro?0:1];
    }
    if(ro&&names[norm(label)])return names[norm(label)];
    return label!==v?label:ro?this.tr(pretty(v)):pretty(v);
  }
  set hass(h){this._hass=h;this.refresh();}
  updateScroll(){
    const area=this.q('.scroll'),arrow=this.q('.page-arrow');
    const height=area.clientHeight;
    if(!height)return;
    const more=area.scrollHeight>height+1;
    arrow.hidden=this.q('.rail').hidden=!more;
    if(!more)return;
    const max=area.scrollHeight-height;
    const up=max-area.scrollTop<=2;
    arrow.classList.toggle('up',up);
    this.caption('.page-arrow',this.tr(up?'Scroll up':'Scroll down'));
    const size=Math.max(9,100*height/area.scrollHeight);
    const thumb=this.q('.rail i');
    thumb.style.height=size+'%';
    thumb.style.top=(100-size)*Math.min(1,Math.max(0,area.scrollTop/max))+'%';
  }
  connectedCallback(){
    clearInterval(this.interval);
    if(this.observer)this.observer.observe(this.q('.viewport'));
    this.interval=setInterval(()=>{if(this.live)this.refresh(true);},15000);
    this.refresh(true);
  }
  disconnectedCallback(){
    this.observer?.disconnect();
    clearInterval(this.interval);clearTimeout(this._errorTimer);
    if(this.shadowRoot)this.closeMenu();
    if(this.pending)clearTimeout(this.pending.timer);
    this.pending=null;
  }
  render(){
    this.shadowRoot.innerHTML=`<style>${css}</style><div class="deck"><ha-card>
    <div class="front">
      <header><div><h2></h2><div class="status" role="status"></div></div>
        <div class="indicators"><div class="battery"><i style="display:flex" hidden>${icon('lock')}</i>${icon('link')}<span></span></div>
        <button class="shrink" hidden>${icon('down')}</button></div></header>
      <div class="scene"><div class="floor"><div class="grid"></div></div>${machine()}</div>
      <div class="mini-info" hidden>
        <div class="mini-name"></div>
        <div class="mini-metrics"><span class="mini-stage"><span></span></span>
          <span class="mini-time">${icon('clock')}<span></span></span>
        </div>
        <div class="mini-value"><span></span><small>%</small></div>
        <div class="mini-line" aria-hidden="true"><div class="fill"></div><i class="tip"></i></div>
      </div>
      <button class="mini-open" type="button" aria-expanded="false" hidden></button>
      <div class="summary"></div>
      <div class="stats"></div>
      <div class="progress"><div class="progress-heading"><span></span><strong></strong></div>
        <div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div class="fill"></div></div></div>
      <div class="controls">
        <button class="settings">${icon('settings')}</button>
        <button class="main"></button>
        <button class="stop">${icon('stop')}</button>
        <button class="power">${icon('power')}</button>
      </div>
      <div class="control-hint" role="status" hidden></div>
    </div>
    <div class="panel" hidden>
      <div class="toolbar"><h3></h3><span class="version">v${VERSION}</span><button class="close">${icon('close')}</button></div>
      <div class="sections"><button class="program"></button><button class="diagnostic"></button></div>
      <div class="viewport"><div class="scroll" tabindex="0"></div>
        <div class="rail" aria-hidden="true" hidden><i></i></div>
        <button type="button" class="page-arrow" hidden>${icon('down')}</button>
      </div>
      <div class="picker-menu" hidden></div>
    </div>
    <div class="prompt" role="dialog" aria-modal="true" aria-labelledby="question" hidden>
     <strong id="question"></strong><small></small><div><button class="no"></button><button class="yes"></button></div>
    </div>
    <p class="error-text" role="alert"></p>
    </ha-card><nav class="dishwasher-nav" hidden></nav></div>`;
    this.bindNavigation();
    const area=this.q('.scroll');
    area.onscroll=()=>this.updateScroll();
    this.q('.page-arrow').onclick=()=>{
      const bottom=area.scrollHeight-area.clientHeight-area.scrollTop<=2;
      area.scrollTo({top:bottom?0:area.scrollTop+Math.max(44,area.clientHeight-42),
        behavior:this.config.animations===false||matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    };
    this.observer?.disconnect();
    if(typeof ResizeObserver!=='undefined'){
      this.observer=new ResizeObserver(()=>this.updateScroll());
      this.observer.observe(this.q('.viewport'));
    }
    this.q('.mini-open').onclick=()=>this.toggleView(true);
    this.q('.shrink').onclick=()=>this.toggleView(false);
    this.q('.settings').onclick=()=>this.settings(true);
    this.q('.close').onclick=()=>this.settings(false);
    this.q('.program').onclick=()=>this.tab('program');
    this.q('.diagnostic').onclick=()=>this.tab('diagnostic');
    this.q('.main').onclick=()=>this.request(this.live?'pause':'start');
    this.q('.stop').onclick=()=>this.request('stop');
    this.q('.power').onclick=()=>this.request('power',yes(this.s.power)?'off':'on');
    this.q('.no').onclick=()=>this.dismiss();
    this.q('.yes').onclick=()=>{
      const job=this.asking;this.dismiss();
      if(job && job.id===this.ids[job.key]&&job.phase===this.state)this.send(job.key,job.value);
    };
    this.shadowRoot.onkeydown=e=>{
      if(e.key==='Escape'){
        if(this._trigger)this.closeMenu(true);
        else if(this.asking)this.dismiss();
        else if(!this.q('.panel').hidden)this.settings(false);
        else if(this.expanded)this.toggleView(false);
      }
    };
  }
  caption(sel,title){
    const b=this.q(sel);b.title=title;b.setAttribute('aria-label',title);
  }
  refresh(force=false){
    const h=this._hass,c=this.config;
    if(!h?.states||!c)return;
    const change=!this.ids||this.registry!==h.entities||this.last===null;
    if(change){
      this.registry=h.entities;
      this.ids=discover(h,c);
      this._otherIds=new Map();
    }
    const entities={},s={};
    for(const k of keys){entities[k]=h.states[this.ids[k]];s[k]=entities[k]?.state;}
    // Keep receiving HA updates while collapsed, including the first state of the next cycle.
    const filtering=this.activeOnly&&!this.preview&&!!c.entity;
    const running=v=>active.includes(v)||v==='pause'||v==='error'||v==='door';
    const visible=!filtering||running(phase(s));
    if(filtering&&!visible&&this.profiles.length>1){
      // Another active machine can wake the card even when the current profile hasn't changed.
      const next=this.profiles.findIndex((profile,i)=>{
        if(i===this._index)return false;
        if(!this._otherIds.has(i))this._otherIds.set(i,discover(h,profile));
        const ids=this._otherIds.get(i);
        return running(phase(Object.fromEntries(Object.entries(ids).map(([k,id])=>[k,h.states[id]?.state]))));
      });
      if(next>=0){
        if(this.pending&&this.ids[this.pending.key]===this.pending.id&&this.pending.key==='stop'&&
           ['idle','off','done'].includes(phase(s)))this.complete(this.pending);
        this.activate(next);return;
      }
    }
    if(!visible){
      this.expanded=false;
      if(!this.q('.panel').hidden)this.settings(false);
    }
    this.showCard(visible);
    const locale=language(h,c);
    if(!change&&!force&&locale===this.locale&&keys.every(k=>this.last[k]===entities[k]))return;
    this.locale=locale;this.last=entities;this.s=s;
    this.childLock=lockState(s.child_lock,entities.child_lock?.attributes?.device_class);
    const state=this.state=phase(s),live=this.live=active.includes(state);
    const rest=['off','idle','offline'].includes(state);
    this.cycleState=cyclePhase(s);
    this.hasCycle=live||state==='pause'||(state==='door'&&(active.includes(this.cycleState)||this.cycleState==='pause'||yes(s.running)));
    const held=state==='pause'||(state==='door'&&this.hasCycle);
    const q=sel=>this.q(sel),tr=v=>this.tr(v);
    if(this.asking&&(this.asking.phase!==state||this.ids[this.asking.key]!==this.asking.id||!this.can(this.asking.key)))this.dismiss();
    if(this.pending&&this.confirmed())this.complete(this.pending);
    const front=q('.front');
    front.dataset.phase=state;
    const zone=norm(s.wash_zone);
    front.dataset.zone=['upper','upperrack','upperonly','top','onoff'].includes(zone)?'upper':
      ['lower','lowerrack','loweronly','bottom','offon'].includes(zone)?'lower':'both';
    front.classList.toggle('rest',rest);front.classList.toggle('running',live);
    front.classList.toggle('static',c.animations===false);
    q('h2').textContent=c.name||tr('Dishwasher');q('h2').hidden=c.show_title===false;
    let status=!c.entity?tr('Select the Progress sensor'):tr(phases[state]);
    if(state==='error'&&!noAlarm(s.alarm_code))status+=' · '+s.alarm_code;
    if(c.stage_label&&state!=='door')status=c.stage_label+' · '+status;
    q('.status').textContent=status;
    q('.battery').hidden=!valid(s.smart_control)&&this.childLock!=='on';
    q('.battery i').hidden=this.childLock!=='on';
    q('.battery>svg').toggleAttribute('hidden',!valid(s.smart_control));
    q('.battery').classList.toggle('dim',!remoteReady(s.smart_control));
    q('.battery span').textContent=valid(s.smart_control)?this.label('smart_control'):this.label('child_lock');
    this.caption('.battery',this.childLock==='on'?this.label('child_lock'):remoteReady(s.smart_control)?tr('Connected'):tr('Smart Control disconnected'));
    const timing=live?timeData(entities,h):held?timeData({completion_time:entities.completion_time},h):{};
    const m=timing.mins,hour=Math.floor(m/60);
    const digits=m==null?null:hour+':'+pad(m%60);
    q('#digits').textContent=digits??({door:'OPEN',off:'',done:'0:00',idle:'0:00',error:'Err',pause:'II'}[state]??'–:––');
    const cycle=valid(s.cycle)?this.option(s.cycle,'cycle'):null;
    const duration=m==null?null:hour?hour+' h '+pad(m%60)+' min':m+' min';
    const stats=[['cycle',cycle],['completion_time',duration],['estimated_finish',held?null:timing.end]].filter(([,v])=>v);
    q('.summary').hidden=!rest||!cycle||state==='offline';
    q('.summary').textContent=this.label('cycle')+' · '+cycle;
    const box=q('.stats');box.hidden=rest||!stats.length;
    box.style.setProperty('--count',stats.length);
    box.replaceChildren(...stats.map(([k])=>el('small','',this.label(k))),...stats.map(([,v])=>el('strong','',v)));
    const pct=number(s.progress_percent);
    q('.progress').hidden=!this.hasCycle||pct===null||pct<0||pct>100;
    q('.progress-heading span').textContent=this.label('progress_percent');
    q('.progress-heading strong').textContent=pct+'%';
    q('.track').setAttribute('aria-label',this.label('progress_percent'));
    q('.track').setAttribute('aria-valuenow',String(pct??0));
    q('.progress .fill').style.width=(pct??0)+'%';
    const mini=this.isMini, hasPct=!q('.progress').hidden;
    q('ha-card').classList.toggle('compact',mini);
    q('.mini-open').hidden=q('.mini-info').hidden=!mini;
    q('.shrink').hidden=!this.expanded;
    this.caption('.shrink',tr('Collapse card'));
    if(mini){
      const name=q('h2').textContent;
      q('.mini-name').textContent=name;
      q('.mini-name').hidden=c.show_title===false;
      q('.mini-stage span').textContent=status;
      q('.mini-time').hidden=!duration;
      q('.mini-time span').textContent=duration||'';
      q('.mini-value').hidden=q('.mini-line').hidden=!hasPct;
      q('.mini-value span').textContent=hasPct?String(pct):'';
      q('.mini-line .fill').style.width=q('.tip').style.left=(hasPct?pct:0)+'%';
      q('.tip').hidden=!hasPct||pct===0;
      this.caption('.mini-open',[name,status,hasPct?pct+'%':'',duration?this.label('completion_time')+' '+duration:'',tr('Expand card')].filter(Boolean).join(' · '));
    }
    this.caption('.settings',tr('Settings'));this.caption('.close',tr('Close'));
    const action=live?'pause':'start';
    if(q('.main').dataset.action!==action){q('.main').innerHTML=icon(action);q('.main').dataset.action=action;}
    const controls=[['.main',action],['.stop','stop'],['.power','power']];
    let count=1;
    const blocked=[];
    for(const [sel,k] of controls){
      const b=q(sel);
      b.hidden=!!c.read_only||!this.ids[k]||(k==='stop'&&!this.hasCycle);
      if(!b.hidden)count++;
      const reason=this.reason(k);
      const caption=k==='start'&&state==='pause'?tr('Resume'):this.label(k);
      this.caption(sel,reason?caption+' · '+reason:caption);
      b.disabled=!!reason;
      if(reason&&!b.hidden)blocked.push(reason);
      b.setAttribute('aria-busy',String(!!this.pending&&this.pending.id===this.ids[k]));
    }
    const hint=q('.control-hint');
    // Keep the door notification neutral. Details are always accessible via Settings.
    const msg=this.preview?tr('Controls are disabled in the editor.'):
      c.read_only?tr('Read-only mode is on.'):
      this.pending||state==='door'?'':blocked.length?(new Set(blocked).size===1?blocked[0]:tr('Check the controls in Settings.')):'';
    hint.textContent=msg;hint.hidden=!msg;
    q('.power').classList.toggle('on',yes(s.power));
    q('.controls').className='controls '+(['','single','pair','triple',''][count]);
    if(!q('.panel').hidden)this.drawPanel();
  }
  settings(open){
    this.closeMenu();
    this.q('.panel').hidden=!open;this.q('.front').style.visibility=open?'hidden':'';
    if(open){this.tab(this.section);this.q('.close').focus({preventScroll:true});}
    else this.q('.settings').focus({preventScroll:true});
  }
  tab(name){
    this.closeMenu();this.section=name;this.drawPanel(true);this.q('.scroll').scrollTop=0;this.updateScroll();
  }
  drawPanel(force=false){
    const q=s=>this.q(s), t=s=>this.tr(s), hidden=hiddenRows(this.config);
    const explain=statusKeys.filter(k=>!hidden.has(k));
    const readings=diagnostic.filter(k=>this.ids[k]&&!hidden.has(k));
    const empty=!explain.length&&!readings.length;
    q('.diagnostic').hidden=empty;
    if(empty)this.section='program';
    const diag=this.section==='diagnostic', technical=this.config.diagnostic_details===true;
    q('h3').textContent=t('Settings');
    for(const [k,text] of [['program','Controls'],['diagnostic','Diagnostics']]){
      q('.'+k).textContent=t(text);q('.'+k).setAttribute('aria-pressed',String(k===this.section));
    }
    const target=q('.scroll');
    const list=diag?readings:program.filter(k=>this.ids[k]);
    const signature=JSON.stringify([this.section,technical,explain,this.locale,this.state,this.s.smart_control,this.s.child_lock,this.childLock,this.last.child_lock?.attributes?.device_class,this.last.delay_start?.attributes,list,...[...list,'power','start','pause','stop'].map(k=>[this.s[k],this.reason(k),this.last[k]?.attributes?.options]),this.pending?.id]);
    if(!force&&this.panelKey===signature)return;
    this.panelKey=signature;
    this.closeMenu();
    const pos=target.scrollTop;
    target.replaceChildren();
    if(diag){
      if(explain.length)target.append(el('strong','control-caption',t('Control status')));
      for(const k of explain){
        const reason=this.ids[k]?this.reason(k):t('Not assigned');
        target.append(el('div','control-caption',this.label(k)+' · '+(reason||t('Available'))));
        if(technical&&this.ids[k])target.append(el('div','control-reason',this.ids[k]));
      }
    }else{
      const reasons=new Map();
      for(const k of list){
        const why=this.reason(k);
        if(why)reasons.set(why,[...(reasons.get(why)||[]),this.label(k)]);
      }
      for(const [why,items] of reasons)target.append(el('div','explain',(items.length===list.length?'':items.join(', ')+' · ')+why));
    }
    if(!list.length&&!diag)target.append(el('p','empty',t('No data')));
    let totals=false;
    for(const k of list){
      const v=this.s[k],a=this.last[k]?.attributes||{},domain=specs[k][1];
      if(!totals&&['water_consumption','energy','energy_saved'].includes(k)){
        totals=true;target.append(el('p','muted',t('Reported totals')));
      }
      const row=el('div','row');row.append(el('span','',this.label(k)));
      const reading=valid(v)?this.option(v,k):t(v==='unavailable'?'Unavailable':'Unknown');
      let control,wrapper;
      if(diag||this.config.read_only){
        let text=reading;
        if(valid(v)){
          if(k==='alarm_code'&&doorCode(v))text=t('Door open');
          else if(k==='alarm_code'&&dishNotice(v))text=t('Information')+' · '+v;
          else if(k==='smart_control')text=t(remoteReady(v)?'Connected':'Disconnected');
          else if(k==='child_lock')text=t(this.childLock==='unknown'?'Unknown':this.childLock==='on'?'Locked':'Unlocked');
          else if(domain==='switch')text=t(yes(v)?'On':'Off');
          else if(number(v)!==null)text=Number(number(v)).toLocaleString(this.locale,{maximumFractionDigits:3})+' '+(a.unit_of_measurement||'');
        }
        control=el('strong','',text);
      }else if(domain==='number'){
        wrapper=el('div','volume');
        const output=el('output'),unit=a.unit_of_measurement||'h';
        control=el('input');control.type='range';
        control.min=a.min??0;control.max=a.max??24;control.step=a.step||1;
        const current=number(v),pending=this.pending?.key===k?this.pending.value:current;
        control.value=pending??control.min;
        const display=value=>{
          const text=value===null?'—':value.toLocaleString(this.locale,{maximumFractionDigits:6})+' '+unit;
          output.textContent=text;control.setAttribute('aria-valuetext',text);
        };
        display(pending);
        control.oninput=()=>display(number(control.value));
        control.onchange=()=>{
          const next=number(control.value);
          if(next!==null&&next!==number(this.s[k])&&this.can(k))this.send(k,next);
        };
        wrapper.append(control,output);
      }else if(domain==='select'){
        control=el('button','picker-trigger',reading);
        control.insertAdjacentHTML('beforeend',icon('down'));
        control.onclick=()=>this.openMenu(control,a.options,v,k,value=>{if(value!==v)this.send(k,value);});
      }else{
        control=el('button','lock',valid(v)?t(yes(v)?'On':'Off'):reading);
        control.setAttribute('aria-pressed',String(yes(v)));
        control.onclick=()=>this.send(k,yes(v)?'off':'on');
      }
      if(!diag&&!this.config.read_only){
        control.setAttribute('aria-label',this.label(k));
        control.title=this.reason(k);
        control.disabled=!!control.title;
        control.setAttribute('aria-busy',String(!!this.pending&&this.pending.id===this.ids[k]));
      }
      row.append(wrapper||control);target.append(row);
      if(diag&&technical)target.append(el('div','control-reason',[this.ids[k],a.device_class,v??'—'].filter(Boolean).join(' · ')));
    }
    target.scrollTop=pos;this.updateScroll();
  }
  can(k){return !this.reason(k);}
  reason(k){
    const t=key=>this.tr(key);
    const e=this.last[k],id=this.ids[k],domain=specs[k][1],s=this.s;
    if(this.preview)return t('Controls are disabled in the editor.');
    if(this.config.read_only)return t('Read-only mode is on.');
    if(this.pending)return t('Waiting for the dishwasher.');
    if(!e||!id?.startsWith(domain+'.'))return t('Check the assigned entity.');
    if(e.state==='unavailable')return t('Entity unavailable.');
    // HA buttons can be "unknown" until their first press. A select may
    // also have options available before it reports its current selection.
    if(domain==='select'&&(!Array.isArray(e.attributes?.options)||!e.attributes.options.length))return t('No options reported.');
    if(domain==='switch'&&!['on','off'].includes(norm(e.state)))return t('Entity state unknown.');
    if(this.ids.child_lock&&this.childLock==='on')return t('Child lock is on.');
    if(k==='start'&&this.state==='door')return t('Close the door before starting.');
    // The power switch and preferences have independent availability.
    // Requiring remote readiness to power up created a circular dependency.
    if(domain!=='button')return '';
    // A disconnected remote sensor cannot start a cycle. It must not mask
    // an available Stop, Pause, switch, number or select in Home Assistant.
    if(k==='pause')return this.live?'':t('No active cycle.');
    if(k==='stop')return this.hasCycle?'':t('No active cycle.');
    if(k==='start'){
      if(this.state==='off'||norm(s.power)==='off')return t('Switch the dishwasher on first.');
      if(this.state==='error')return t('Check the dishwasher alarm.');
      if(this.state==='offline')return t('Check the stage and machine state sensors.');
      if(this.ids.child_lock&&this.childLock==='unknown')return t('Check the child lock sensor.');
      if(this.ids.smart_control&&!remoteReady(s.smart_control))return t(valid(s.smart_control)?'Enable Smart Control on the dishwasher.':'Check the Smart Control sensor.');
      return ['pause','idle','done'].includes(this.state)?'':t('A cycle is in progress.');
    }
    return t('Check the assigned entity.');
  }
  request(key,value){
    if(this.pending||!this.can(key))return;
    if(key==='pause')return this.send(key);
    const question=key==='power'?(value==='on'?'Turn on?':'Turn off?'):key==='stop'?'Stop program?':this.state==='pause'?'Resume program?':'Start program?';
    this.asking={key,value,id:this.ids[key],phase:this.state};
    this.q('.prompt').hidden=false;this.q('.front').inert=true;
    this.q('#question').textContent=this.tr(question);
    const context=this.q('.prompt small');
    context.hidden=this.profiles.length<2;
    context.textContent=context.hidden?'':dishwasherName(this._hass,this.config,this._index);
    this.q('.yes').textContent=this.tr('Confirm');this.q('.no').textContent=this.tr('Cancel');
    this.q('.no').focus({preventScroll:true});
  }
  dismiss(){
    const key=this.asking?.key;
    this.asking=null;this.q('.prompt').hidden=true;this.q('.front').inert=false;
    this.q(key==='power'?'.power':key==='stop'?'.stop':'.main').focus({preventScroll:true});
  }
  confirmed(){
    const {id,key,value}=this.pending;
    if(this.ids[key]!==id)return false;
    if(key==='start')return this.live;
    if(key==='pause')return this.state==='pause';
    if(key==='stop')return ['idle','off','done'].includes(this.state==='door'?this.cycleState:this.state);
    if(key==='delay_start')return number(this.s[key])===value;
    return this.s[key]===value;
  }
  complete(job,msg){
    if(this.pending!==job)return;
    clearTimeout(job.timer);this.pending=null;
    if(msg&&this.ids[job.key]===job.id){
      this.q('.error-text').textContent=msg;
      clearTimeout(this._errorTimer);
      this._errorTimer=setTimeout(()=>this.q('.error-text').textContent='',6000);
    }
  }
  async send(key,value){
    if(!this.isConnected||this.pending||!this.can(key))return;
    const id=this.ids[key],domain=specs[key][1];
    const action={switch:'turn_'+value,button:'press',select:'select_option',number:'set_value'}[domain];
    const data={entity_id:id};
    if(domain==='select'){
      if(!this.last[key].attributes.options.includes(value))return;
      data.option=value;
    }
    if(domain==='number'){
      const a=this.last[key].attributes||{};
      if(!Number.isFinite(value)||value<(a.min??0)||value>(a.max??24))return;
      data.value=value;
    }
    const job=this.pending={key,id,value};
    this.q('.error-text').textContent='';
    job.timer=setTimeout(()=>{this.complete(job,this.tr('No confirmation after 12 s'));this.refresh(true);},12000);
    this.refresh(true);
    try{await this._hass.callService(domain,action,data);}
    catch{this.complete(job,this.tr('Command failed'));this.refresh(true);}
  }
    bindNavigation() {
      const count = this.profiles.length;
      if (count < 2) return;
      const nav = this.q('.dishwasher-nav');
      nav.hidden = false;
      this.q('.deck').classList.add('multiple');
      this.profiles.forEach((profile,index) => {
        const button = el('button','dishwasher-choice',dishwasherName(this._hass,profile,index));
        button.type = 'button';
        button.setAttribute('aria-pressed',String(index === this._index));
        button.onclick = event => {
          if (index === this._index) return;
          this.activate(index);
          if (!event.detail) this.q('.dishwasher-nav').children[index].focus({preventScroll:true});
        };
        nav.append(button);
      });

      // Only the front face handles horizontal gestures. The delay slider,
      // floating menus and the dashboard's vertical scrolling keep their own events.
      const front = this.q('.front');
      let start;
      front.onpointerdown = e => {
        start = null;
        if (!e.isPrimary || e.button !== 0 || e.target.closest('button,input')) return;
        start = {id:e.pointerId,x:e.clientX,y:e.clientY};
        if (front.hasPointerCapture?.(e.pointerId) === false && e.isTrusted)
          front.setPointerCapture(e.pointerId);
      };
      front.onpointercancel = front.onlostpointercapture = () => { start = null; };
      front.onpointerup = e => {
        if (!start || e.pointerId !== start.id) return;
        const dx = e.clientX-start.x, dy = e.clientY-start.y;
        start = null;
        if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy)*1.5) return;
        this.activate((this._index + (dx < 0 ? 1 : -1) + count) % count);
      };
    }
    closeMenu(restore = false) {
      if (!this._trigger) return;
      this._listeners.abort();
      const menu = this.q('.picker-menu');
      if (menu.hidePopover && menu.matches(':popover-open')) menu.hidePopover();
      menu.hidden = true;
      menu.classList.remove('shown');
      this._trigger.setAttribute('aria-expanded','false');
      if (restore) this._trigger.focus({preventScroll:true});
      this._trigger = null;
    }
    openMenu(trigger, values, active, key, change) {
      const same = trigger === this._trigger;
      this.closeMenu();
      if (same) return;
      const menu = this.q('.picker-menu');
      this._trigger = trigger;
      trigger.setAttribute('aria-expanded','true');
      menu.replaceChildren();
      for (const value of values) {
        const option = el('button','picker-option',this.option(value,key));
        option.setAttribute('aria-pressed',String(value === active));
        if (value === active) {
          const check = el('ha-icon');
          check.setAttribute('icon','mdi:check');
          option.append(check);
        }
        option.onclick = () => { this.closeMenu(true); change(value); };
        menu.append(option);
      }
      menu.hidden = false;
      menu.classList.add('shown');
      if (menu.showPopover) {
        menu.popover = 'manual';
        menu.showPopover();
      }
      const r = trigger.getBoundingClientRect();
      const width = Math.min(innerWidth - 16, Math.max(r.width,176));
      const below = innerHeight - r.bottom - 14;
      const above = r.top - 14;
      menu.style.width = width+'px';
      menu.style.left = Math.max(8,Math.min(innerWidth-width-8,r.right-width))+'px';
      const up = below < Math.min(256,menu.scrollHeight+2) && above > below;
      menu.style.maxHeight = Math.min(256,up ? above : below)+'px';
      menu.style.top = (up ? r.top-menu.offsetHeight-6 : r.bottom+6)+'px';
      this._listeners = new AbortController();
      const opts = {capture:true,signal:this._listeners.signal};
      const dismiss = e => {
        const path = e.composedPath();
        if (!path.includes(menu) && !path.includes(trigger)) this.closeMenu();
      };
      document.addEventListener('pointerdown',dismiss,opts);
      document.addEventListener('focusin',dismiss,opts);
      window.addEventListener('resize',() => this.closeMenu(),opts);
      window.addEventListener('scroll',dismiss,opts);
      this.q('.scroll').addEventListener('scroll',dismiss,opts);
      const current = menu.querySelector('[aria-pressed=true]') || menu.firstElementChild;
      current.focus({preventScroll:true});
      menu.scrollTop = current.offsetTop - menu.clientHeight/2 + current.offsetHeight/2;
    }

}
  class VantisDishwasherEditor extends HTMLElement {
    editIndex = 0;
    section = 'appearance';

    setConfig(c) {
      // Home Assistant may echo the edit while the user is still typing.
      if (this.lastSaved && JSON.stringify(c) === this.lastSaved) return;
      this.lastSaved = null;
      const {dishwashers, ...base} = c;
      const first = {};
      for (const key of [...Object.keys(fields), 'name','animations','auto_detect','read_only','hidden_diagnostics','diagnostic_details', ...Object.keys(appearance(c)),
                         ...Object.keys(labels).map(k => k+'_label')]) {
        if (key in base) {
          first[key] = base[key];
          delete base[key];
        }
      }
      this.base = base;
      const extra = profiles({dishwashers}).map(p => ({...appearance(c), ...p}));
      this.items = first.entity || !extra.length ? [first,...extra] : extra;
      this.editIndex = Math.min(this.editIndex,this.items.length-1);
      this.draw();
    }
    set hass(h) {
      const old = lang(this._hass);
      this._hass = h;
      if (!this.shadowRoot || old !== lang(h)) this.draw();
      else this.shadowRoot.querySelectorAll('ha-entity-picker').forEach(p => p.hass = h);
    }
    save() {
      const [first,...others] = this.items.filter(p => p.entity);
      if (!first) return;
      const config = {...this.base,...first};
      if (others.length) config.dishwashers = others.map(p => ({...p}));
      this.lastSaved = JSON.stringify(config);
      this.dispatchEvent(new CustomEvent('config-changed',{detail:{config},bubbles:true,composed:true}));
    }
    emit(key,value) {
      const target = this.items[this.editIndex];
      if (value == null || value === '') delete target[key];
      else target[key] = value;
      if (target.entity) this.save();
      if (key === 'entity' || key === 'language') this.draw();
    }
    addDishwasher() {
      const draft = this.items.findIndex(p => !p.entity);
      if (draft === -1) this.items.push(appearance(this.items[this.editIndex]));
      this.editIndex = draft === -1 ? this.items.length-1 : draft;
      this.section = 'appearance';
      this.draw();
      this.shadowRoot.querySelector('.dishwasher-picker').focus();
    }
    removeDishwasher() {
      const [removed] = this.items.splice(this.editIndex,1);
      this.editIndex = Math.max(0,this.editIndex-1);
      if (removed.entity) this.save();
      this.draw();
    }
    draw() {
      if (!this.items) return;
      if (!this.shadowRoot) this.attachShadow({mode:'open'});
      const root = this.shadowRoot;
      const editing = this.items[this.editIndex];
      const t = key => translate(this._hass,key,editing);
      root.innerHTML = `<style>
        * {box-sizing:border-box}
        :host {display:block; color:var(--primary-text-color)}
        ha-entity-picker,.field,.switch {display:block; margin:12px 0}
        .switch,.profiles {display:flex; align-items:center; justify-content:space-between; gap:8px}
        .field {font-size:13px; color:var(--secondary-text-color)}
        input {display:block; width:100%; padding:11px 12px; margin-top:5px; font:inherit; font-size:16px;
          border-radius:9px; color:var(--primary-text-color); background:var(--secondary-background-color);
          border:1px solid var(--divider-color,#9996)}
        .choices,.sections,.tabs {display:flex; gap:5px; margin:6px 0 16px}
        button {min-width:0; flex:1; min-height:40px; font:inherit; font-size:14px; border-radius:10px;
          cursor:pointer; background:var(--secondary-background-color); color:var(--primary-text-color);
          border:1px solid var(--divider-color,#9996); overflow-wrap:anywhere}
        button[aria-pressed=true],button[aria-selected=true] {border-color:var(--primary-color);
          color:var(--primary-color); box-shadow:inset 0 0 0 1px var(--primary-color)}
        :focus-visible {outline:2px solid var(--primary-color); outline-offset:-2px}
        small {color:var(--secondary-text-color)}
        .tabs {overflow-x:auto; min-width:0; margin:0; flex:1; padding:3px 0}
        .profile,.add-dishwasher {flex:none; padding:0 12px; white-space:nowrap}
        .add-dishwasher {color:var(--primary-color)}
        .sections {background:var(--secondary-background-color); border-radius:12px; padding:4px}
        .sections button {font-size:13px; border-color:transparent; min-height:34px}
        .sections [aria-selected=true] {background:var(--card-background-color); box-shadow:0 1px 5px #0001}
        .visibility{border-bottom:1px solid var(--divider-color,#9995);padding-bottom:10px;margin-bottom:16px}
        .visibility strong{display:block;margin:14px 0 6px}
        .visibility .switch{margin:0;min-height:42px}
        .visibility ha-switch{flex:none}
        .visibility small{display:block;line-height:1.45}
        .match-note {display:block; line-height:1.45}
        .fill-device {width:100%; margin:8px 0 16px; color:var(--primary-color)}
        summary {cursor:pointer; padding:10px 0}
        .remove {color:var(--error-color); padding-inline:12px; margin-top:10px}
        .warning {color:var(--error-color)}
        footer {margin-top:16px; text-align:right}
      </style>`;
      const tabs = (cls,caption,entries,selected,change) => {
        const group = el('div',cls);
        group.setAttribute('role','tablist');
        group.setAttribute('aria-label',caption);
        entries.forEach(([key,title],index) => {
          const tab = el('button',cls === 'tabs' ? 'profile' : 'section',title);
          tab.type = 'button';
          tab.id = cls+'-'+index;
          tab.dataset.value = key;
          tab.setAttribute('role','tab');
          tab.setAttribute('aria-selected',String(selected === key));
          tab.setAttribute('aria-controls',cls+'-panel');
          tab.tabIndex = selected === key ? 0 : -1;
          const select = i => {
            change(entries[i][0]);
            this.draw();
            const next = root.querySelector('.'+cls).children[i];
            next.focus({preventScroll:true});
          };
          tab.onclick = () => select(index);
          tab.onkeydown = e => {
            const n = entries.length;
            const i = {ArrowLeft:(index+n-1)%n, ArrowRight:(index+1)%n, Home:0, End:n-1}[e.key];
            if (i == null) return;
            e.preventDefault();
            select(i);
          };
          group.append(tab);
        });
        const panel = el('div');
        panel.id = cls+'-panel';
        panel.setAttribute('role','tabpanel');
        panel.setAttribute('aria-labelledby',cls+'-'+entries.findIndex(([key]) => key === selected));
        return [group,panel];
      };
      const top = el('div','profiles');
      const [profilesBar,profilePanel] = tabs('tabs',t('Edit dishwasher'),
        this.items.map((p,i) => [i,t('Dishwasher')+' '+(i+1)]),this.editIndex,i => this.editIndex = i);
      const add = el('button','add-dishwasher','+ '+t('Add'));
      add.setAttribute('aria-label',t('Add dishwasher'));
      add.type = 'button';
      add.onclick = () => this.addDishwasher();
      top.append(profilesBar,add);
      root.append(top,profilePanel);
      const active = profilesBar.children[this.editIndex];
      profilesBar.scrollLeft = active.offsetLeft - profilesBar.children[0].offsetLeft -
        (profilesBar.clientWidth - active.offsetWidth)/2;
      const warning = el('div','warning');
      warning.setAttribute('role','alert');
      const pickerFor = key => {
        const [caption,...domains] = fields[key];
        const picker = el('ha-entity-picker',key === 'entity' ? 'dishwasher-picker' : key);
        picker.hass = this._hass;
        picker.label = t(caption);
        picker.includeDomains = domains;
        picker.value = editing[key] || '';
        picker.allowCustomEntity = true;
        if (key === 'entity') picker.excludeEntities = this.items.filter(p => p !== editing && p.entity).map(p=>p.entity);
        picker.addEventListener('value-changed',e => {
          if (this.items[this.editIndex] !== editing) return;
          const value = e.detail.value;
          if (key === 'entity') {
            if (value === editing.entity) return;
            const duplicate = this.items.some(p => p !== editing && p.entity === value);
            if (!/^sensor\.\w+$/.test(value) || duplicate) {
              warning.textContent = t(duplicate ? 'Already added' : 'Select a dishwasher entity');
              picker.value = editing.entity || '';
              return;
            }
          }
          if(key==='entity' && editing.entity && value!==editing.entity) {
            for(const other of Object.keys(fields)) if(other!=='entity') delete editing[other];
          }
          this.emit(key,value);
        });
        return picker;
      };
      profilePanel.append(pickerFor('entity'),warning);
      if (!editing.entity) profilePanel.append(el('small','',t('Select a dishwasher to save this profile.')));
      const [sections,panel] = tabs('sections',t('Card settings'),[
        ['appearance',t('Appearance')],['entities',t('Entities')],['diagnostics',t('Diagnostics')],['labels',t('Labels')]
      ],this.section,key => this.section = key);
      profilePanel.append(sections,panel);
      const field = (key,caption) => {
        const label = el('label','field',t(caption));
        const input = el('input');
        input.type = 'text';
        input.name = key;
        input.value = editing[key] ?? '';
        input.placeholder = t(caption);
        input.addEventListener('input',() => {
          if (this.items[this.editIndex] === editing) this.emit(key,input.value);
        });
        label.append(input);
        return label;
      };
      if (this.section === 'appearance') {
        panel.append(field('name','Title'));
        const compactSwitch=(key,caption,help,cardWide=false)=>{
          const row=el('label','switch',t(caption)), sw=el('ha-switch');
          sw.checked=cardWide?!!this.base[key]:!!editing[key];
          sw.addEventListener('change',()=>{
            if(cardWide){this.base[key]=sw.checked;this.save();}
            else this.emit(key,sw.checked);
          });
          row.append(sw);
          panel.append(row,el('small','match-note',t(help)));
        };
        compactSwitch('compact','Compact view','Tap the compact card for controls.');
        compactSwitch('active_only','Show only during a cycle','All profiles show pauses, delays, an open door and alarms.',true);
        const label = el('label','switch',t('Show title'));
        const toggle = el('ha-switch');
        toggle.checked = editing.show_title !== false;
        toggle.addEventListener('change',() => this.emit('show_title',toggle.checked));
        label.append(toggle);
        panel.append(label);
        for (const [key,caption,items] of [['language','Language',['auto','ro','en']],['size','Card size',sizes],['theme','Theme',themes]]) {
          const group = el('div','choices '+key);
          group.setAttribute('role','group');
          group.setAttribute('aria-label',t(caption));
          panel.append(el('div','',t(caption)),group);
          for (const item of items) {
            const button = el('button','',item === 'ro' ? 'Română' : item === 'en' ? 'English' : t(pretty(item)));
            button.type = 'button';
            button.dataset.value = item;
            button.setAttribute('aria-pressed',String(appearance(editing)[key] === item));
            button.onclick = () => {
              for (const b of group.children) b.setAttribute('aria-pressed',String(button === b));
              this.emit(key,item);
            };
            group.append(button);
          }
        }
        for(const [key,caption,defaultOn] of [['animations','Animations',true],['auto_detect','Auto-detect entities',true],['read_only','Read only',false]]){
          const row = el('label','switch',t(caption)), sw=el('ha-switch');
          sw.checked=editing[key]??defaultOn;
          sw.addEventListener('change',()=>this.emit(key,sw.checked));
          row.append(sw);panel.append(row);
        }
        panel.append(el('small','',t('Changing the main sensor clears manual assignments.')));
      } else if (['entities','diagnostics'].includes(this.section)) {
        if(this.section==='diagnostics'){
          const box=el('div','visibility'), hidden=hiddenRows(editing);
          const switches=new Map();
          const commit=()=>this.emit('hidden_diagnostics',hidden.size?[...hidden]:null);
          const addSwitch=(caption,checked,change)=>{
            const row=el('label','switch',caption),sw=el('ha-switch');
            sw.checked=checked;sw.setAttribute('aria-label',caption);
            sw.addEventListener('change',()=>{if(this.items[this.editIndex]===editing)change(sw.checked);});
            row.append(sw);box.append(row);return sw;
          };
          box.append(el('strong','',t('Visible in Diagnostics')),el('small','',t('Choose rows to display. Hiding a row keeps the entity active.')));
          const actions=el('div','choices');
          for(const [caption,show] of [['Show all',true],['Hide all',false]]){
            const button=el('button','',t(caption));button.type='button';
            button.onclick=()=>{
              for(const [k,sw] of switches){
                sw.checked=show;
                if(show)hidden.delete(k);else hidden.add(k);
              }
              commit();
            };
            actions.append(button);
          }
          box.append(actions);
          addSwitch(t('Technical details'),editing.diagnostic_details===true,on=>this.emit('diagnostic_details',on||null));
          box.append(el('small','',t('Show entity IDs, device classes and raw states.')));
          for(const [title,group] of [['Control status',statusKeys],['Sensor readings',diagnostic]]){
            box.append(el('strong','',t(title)));
            for(const k of group){
              const sw=addSwitch(editing[k+'_label']||t(labels[k]),!hidden.has(k),on=>{
                if(on)hidden.delete(k);else hidden.add(k);
                commit();
              });
              switches.set(k,sw);
            }
          }
          panel.append(box,el('strong','',t('Sensor assignments')));
        }
        const note=el('small','match-note',t('Only unique matches on the same device are detected.'));
        note.setAttribute('role','status');
        const fill=el('button','fill-device',t('Fill from device'));
        fill.type='button';
        fill.onclick=()=>{
          let count=0;
          for(const [k,id] of Object.entries(discover(this._hass,editing,true))){
            const key=fieldKey(k);
            if(id&&!editing[key]){ editing[key]=id; count++; }
          }
          if(!count){note.textContent=t('No additional matches');return;}
          this.save();this.draw();
          root.querySelector('.match-note').textContent=t('Entities added')+' · '+count;
        };
        panel.append(note,fill);
        const detected=discover(this._hass,editing);
        for(const k of keys.slice(1)){
          if(diagnostic.includes(k)!==(this.section==='diagnostics'))continue;
          const key=fieldKey(k);
          panel.append(pickerFor(key));
          if(k==='progress_percent')panel.append(el('small','',t('Use the percentage sensor here.')));
          if(!editing[key]&&detected[k])panel.append(el('small','match-note','Auto · '+detected[k]));
        }
      } else {
        panel.append(el('small','',t('Leave empty to use the default label.')));
        for (const [key,caption] of Object.entries(labels)) {
          panel.append(field(key+'_label',caption));
        }
      }
      if (!editing.entity || this.items.filter(p => p.entity).length > 1) {
        const remove = el('button','remove',editing.entity
          ? t('Remove dishwasher')+' · '+dishwasherName(this._hass,editing,this.editIndex) : t('Cancel'));
        remove.type = 'button';
        remove.onclick = () => this.removeDishwasher();
        if (this.items.length > 1) profilePanel.append(remove);
      }
      const footer = el('footer');
      footer.append(el('small','', 'Vantis Dishwasher Card · v'+VERSION));
      root.append(footer);
    }
  }
  if (!customElements.get('vantis-dishwasher-editor')) customElements.define('vantis-dishwasher-editor',VantisDishwasherEditor);
  if (!customElements.get(TYPE)) customElements.define(TYPE,VantisDishwasherCard);
  window.customCards = window.customCards || [];
  if (!window.customCards.some(card => card.type === TYPE)) window.customCards.push({
    type:TYPE, name:'Vantis Dishwasher Card', description:'Animated dishwasher with compact tracking, door status and device controls · v'+VERSION
  });
})();
