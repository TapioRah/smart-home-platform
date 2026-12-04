// Kielituki: sisäiset arvot pysyvät suomenkielisinä, vain näkyvät tekstit käännetään.
let language = 'fi';
try { if (localStorage.getItem('kotini-language') === 'en') language = 'en'; } catch (_) {}
const translations = {
  "Tervetuloa Kotini-sovellukseen": "Welcome to My Home",
  "Valitse etusivulta tai valikosta haluamasi toiminto. Ajastukset löytyvät myös yhteisestä näkymästä. Kaikki laitteet ja turvallisuustoiminnot ovat simuloituja.": "Choose a feature from the dashboard or menu. Schedules are also available in a shared view. All devices and safety features are simulated.",
  "Näin käytät Kotini-sovellusta": "How to use My Home",
  "Valitse toiminto valikosta. Lämmityksessä ja valaistuksessa valitse ensin huone. Ajastukset voit tarkistaa ja muuttaa Ajastukset-näkymässä. Kameratallenteen voit hakea kellonajalla. Oven avaus ja hätäpuhelu pyytävät vahvistuksen.": "Choose a feature from the menu. For heating and lighting, select a room first. Review and edit schedules in the Schedules view. Search camera recordings by time. Unlocking the door and emergency calls require confirmation.",
  "Simuloi poikkeamia käytettävyystestiä varten. Mikään toiminto ei ohjaa oikeita laitteita.": "Simulate issues for usability testing. No action controls real devices.",
  "Oikeassa hätätilanteessa soita 112. Tämä prototyyppi ei yhdistä hätäkeskukseen.": "In a real emergency, call 112. This prototype does not connect to emergency services.",
  "Ovi lukittuu automaattisesti 15 sekunnin kuluttua. Toiminto on simuloitu.": "The door locks automatically after 15 seconds. This action is simulated.",
  "Valitse aika tai liiketapahtuma nähdäksesi tallenteen kohdan. Kuvamateriaali on simuloitu.": "Select a time or motion event to view the recording. Footage is simulated.",
  "Kameraan ei saada yhteyttä. Tarkista verkkoyhteys ja yritä uudelleen.": "Cannot connect to the camera. Check your network connection and try again.",
  "Oveen ei saada yhteyttä. Tarkista verkkoyhteys.": "Cannot connect to the door. Check your network connection.",
  "Sulje veden pääventtiili, jos se on turvallista, ja ota yhteys huoltoon.": "Close the main water valve if safe and contact maintenance.",
  "Jos havaitset tulipalon, poistu turvallisesti ja soita 112.": "If you detect a fire, evacuate safely and call 112.",
  "Kytke johto, jotta ajastettu lataus voi alkaa.": "Connect the cable to enable scheduled charging.",
  "Autoa ei ole kytketty laturiin.": "The car is not connected to the charger.",
  "Tarkista kellonaika ja lämpötila (15–28 °C).": "Check the time and temperature (15–28 °C).",
  "Hätäpuhelu simuloitu – oikeaa puhelua ei tehty": "Emergency call simulated – no real call was made",
  "Simuloitu kuva kodin sisäänkäynnistä": "Simulated image of the home entrance",
  "Ovisilmän kuva ei ole saatavilla.": "Door viewer image unavailable.",
  "Kamerakuva ei ole saatavilla.": "Camera image unavailable.",
  "Lukkoon ei saada yhteyttä": "Cannot connect to the lock",
  "Tervetuloa kotiin": "Welcome home",
  "Älykodin hallinta": "Smart home control",
  "Omakotitalo · 3h + k": "Detached house · 3 rooms + kitchen",
  "3h + k": "3 rooms + kitchen",
  "Kotini": "My Home",
  "Etusivu": "Home",
  "Lämmitys": "Heating",
  "Valaistus": "Lighting",
  "Auton lataus": "Car charging",
  "Kameravalvonta": "Cameras",
  "Ulko-ovi": "Front door",
  "Paloturva": "Fire safety",
  "Vesiturva": "Water safety",
  "Ajastukset": "Schedules",
  "Ohjeet": "Help",
  "Olohuone": "Living room",
  "Makuuhuone": "Bedroom",
  "Lastenhuone": "Children’s room",
  "Keittiö": "Kitchen",
  "Kylpyhuone": "Bathroom",
  "Simulaatio": "Simulation",
  "Prototyyppi": "Prototype",
  "Kodin tila": "Home status",
  "Tarkista turvallisuus": "Check safety",
  "Turvajärjestelmät kunnossa": "Safety systems OK",
  "Ulkolämpötila": "Outdoor temperature",
  "Valitse kodin käyttötila": "Select home mode",
  "Kotona-tila käytössä": "Home mode active",
  "Poissa-tila käytössä": "Away mode active",
  "Yö-tila käytössä": "Night mode active",
  "Kotona": "Home",
  "Poissa": "Away",
  "Yö": "Night",
  "huonetta päällä": "rooms on",
  "Lataus klo": "Charging at",
  "Ei kytketty": "Disconnected",
  "Kytketty": "Connected",
  "Livekuva ja tallenteet": "Live view and recordings",
  "Ei yhteyttä lukkoon": "Lock disconnected",
  "Ei yhteyttä": "Disconnected",
  "Lukitus avattu": "Unlocked",
  "Lukittu": "Locked",
  "Avattu": "Unlocked",
  "3 hälytintä kunnossa": "3 alarms OK",
  "Vuotohälytys": "Leak alert",
  "Ei vuotoja": "No leaks",
  "aktiivista": "active",
  "Tavoitelämpötila": "Target temperature",
  "Lämpötila asetettu": "Temperature set",
  "Sammuta valot": "Turn lights off",
  "Sytytä valot": "Turn lights on",
  "Valaistus päivitetty": "Lighting updated",
  "Päällä": "On",
  "Päälle": "On",
  "Pois käytöstä": "Disabled",
  "Poista käytöstä": "Disable",
  "Ota käyttöön": "Enable",
  "Pois": "Off",
  "Uusi ajastus": "New schedule",
  "Muokkaa ajastusta": "Edit schedule",
  "Tarkista ajastus": "Review schedule",
  "Poistetaanko ajastus?": "Delete schedule?",
  "Ajastus päivitetty": "Schedule updated",
  "Ajastus poistettu": "Schedule deleted",
  "Ei ajastuksia.": "No schedules.",
  "Ajastus": "Schedule",
  "Toiminto": "Action",
  "Huone": "Room",
  "Aloitusaika": "Start time",
  "Toistuvuus": "Repeat",
  "Kerran": "Once",
  "Joka päivä": "Every day",
  "Jatka": "Continue",
  "Peruuta": "Cancel",
  "Tallenna": "Save",
  "tallennettu": "saved",
  "Muokkaa": "Edit",
  "Poista": "Delete",
  "Käytössä": "Enabled",
  "Lataus alkaa": "Charging starts",
  "klo": "at",
  "Sähköauto": "Electric car",
  "Latausjohto kytketty": "Charging cable connected",
  "Latauksen ajastus": "Charging schedule",
  "Ajasta lataus": "Schedule charging",
  "Ulko-oven kamera": "Front door camera",
  "Livekuva": "Live view",
  "Tallenteet": "Recordings",
  "Simuloitu kuva": "Simulated image",
  "Päivämäärä": "Date",
  "Tallenteen kohta:": "Recording time:",
  "Hae kellonajalla": "Search by time",
  "Siirry aikaan": "Go to time",
  "Liikehavainnot": "Motion events",
  "Yritä uudelleen": "Try again",
  "Yhteys palautettu": "Connection restored",
  "Lukituksen tila": "Lock status",
  "Yhteys kunnossa": "Connected",
  "Avaa ovi": "Unlock door",
  "Lukitse ovi": "Lock door",
  "Ovisilmä": "Door viewer",
  "Avataanko ulko-ovi?": "Unlock front door?",
  "Avaa lukitus": "Unlock",
  "Oven lukitus avattu": "Door unlocked",
  "Ovi lukittu automaattisesti": "Door locked automatically",
  "Ovi lukittu": "Door locked",
  "Palohälyttimet": "Smoke alarms",
  "Hälytys": "Alarm",
  "Kunnossa": "OK",
  "Hätätilanne": "Emergency",
  "Soita 112": "Call 112",
  "Vahvista simuloitu puhelu": "Confirm simulated call",
  "Vuototunnistimet": "Leak sensors",
  "Vuoto havaittu": "Leak detected",
  "Ei vuotoa": "No leak",
  "Vesimittari": "Water meter",
  "Viimeisin lukema": "Latest reading",
  "Tänään": "Today",
  "Kulutus viimeiset 7 päivää": "Consumption over the last 7 days",
  "Päivä": "Day",
  "litraa": "litres",
  "Ma": "Mon",
  "Ti": "Tue",
  "Ke": "Wed",
  "To": "Thu",
  "Pe": "Fri",
  "La": "Sat",
  "Su": "Sun",
  "Testitilanteet": "Test scenarios",
  "Irrota latausjohto": "Disconnect charging cable",
  "Kytke latausjohto": "Connect charging cable",
  "Katkaise kamerayhteys": "Disconnect camera",
  "Palauta kamerayhteys": "Reconnect camera",
  "Poista vuotohälytys": "Clear leak alert",
  "Simuloi vesivuoto": "Simulate water leak",
  "Poista palohälytys": "Clear fire alarm",
  "Simuloi palohälytys": "Simulate fire alarm",
  "Katkaise lukon yhteys": "Disconnect lock",
  "Palauta lukon yhteys": "Reconnect lock",
  "Aloita": "Start",
  "128,46": "128.46",
  "Kotini – Älykoti": "My Home – Smart home"
};
const translationKeys = Object.keys(translations).sort((a,b)=>b.length-a.length);
function translate(text) {
    if(language !== 'en') return text;
    // Sanarajat estävät lyhyiden viikonpäivien osumisen muiden sanojen sisään.
    const pattern = translationKeys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
    return text.replace(new RegExp('(?<![\\p{L}])(?:'+pattern+')(?![\\p{L}])','gu'), m=>translations[m]);
}
function translateTree(root) {
    if(language !== 'en') return;
    root.querySelectorAll('option:not([value])').forEach(el=>el.value=el.textContent);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) walker.currentNode.nodeValue=translate(walker.currentNode.nodeValue);
    root.querySelectorAll('[aria-label],[title],option').forEach(el=>{
        if(el.tagName==='OPTION' && !el.hasAttribute('value')) el.value=el.textContent;
        for(const attr of ['aria-label','title']) if(el.hasAttribute(attr)) el.setAttribute(attr,translate(el.getAttribute(attr)));
    });
}
function setLanguage(value) {
    language=value==='en'?'en':'fi';
    try { localStorage.setItem('kotini-language',language); } catch (_) {}
    $('language').value=language;
    document.documentElement.lang=language;
    document.title=translate('Kotini – Älykoti');
    $('brand').textContent=translate('⌂ Kotini');
    $('sidebar-info').innerHTML=translate('Älykodin hallinta')+'<br>'+translate('3h + k · Simulaatio');
    $('toast').textContent='';
    render();
}

// Huoneet ja navigoinnin näkymät
const rooms = ['Olohuone', 'Makuuhuone', 'Lastenhuone', 'Keittiö'];
const pages = {
    home: ['⌂', 'Etusivu'],
    heat: ['🌡', 'Lämmitys'],
    light: ['💡', 'Valaistus'],
    car: ['🔌', 'Auton lataus'],
    camera: ['▣', 'Kameravalvonta'],
    door: ['🔒', 'Ulko-ovi'],
    fire: ['🔥', 'Paloturva'],
    water: ['💧', 'Vesiturva'],
    schedule: ['◷', 'Ajastukset'],
    help: ['ⓘ', 'Ohjeet']
};

// Sovelluksen alkutila ja simuloitujen laitteiden arvot
let page = 'home';
let room = 0;
let temp = [21, 20, 22, 21];
let lights = [true, false, true, false];
let mode = 'Kotona';
let locked = true;
let connected = true;
let camOnline = true;
let leak = false;
let fire = false;
let doorOnline = true;
let live = true;
let minute = 930;
let date = '2026-11-28';
let schedules = [];
let timer;
let toastTimer;

// HTML-elementtien hakeminen ja käyttöliittymän rakennuspalikat
const $ = id => document.getElementById(id);
const btn = (label, action, cls = '') => `<button class="${cls}" onclick="${action.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}">${label}</button>`;
const card = (title, body) => `<section class="card"><h2>${title}</h2>${body}</section>`;

// Navigointi näkymästä toiseen
const go = p => {
    page = p;
    render();
    window.scrollTo(0, 0);
};

// Käyttäjäpalaute ja ilmoituksen automaattinen poistuminen
const notify = t => {
    $('toast').textContent = translate(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').textContent = '', 4500);
};

// Vahvistusikkunoiden avaaminen ja sulkeminen
const closeModal = () => $('modal').close();
const modal = (title, body) => {
    $('modal').innerHTML = `<h2>${title}</h2>${body}`;
    translateTree($('modal'));
    $('modal').showModal();
};

// Kellonajan muotoilu ja huonevalinnat
const clock = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const roomTabs = () => `<div class="row" style="margin-bottom:16px">${rooms.map((r, i) => btn(r, `room=${i};render()`, i === room ? 'selected room' : 'room')).join('')}</div>`;
const tile = (p, info) => `<button class="tile" onclick="go('${p}')"><span class="ico ico-${p}">${pages[p][0]}</span><span>${pages[p][1]}<small>${info}</small></span></button>`;

// Simuloitu kamerakuva
function cameraArt() {
    return `<div class="camera"><svg viewBox="0 0 600 260" role="img" aria-label="Simuloitu kuva kodin sisäänkäynnistä"><rect width="600" height="260" fill="#a6bec6"/><rect y="170" width="600" height="90" fill="#9299a5"/><path d="M80 170V75L250 20L420 75V170Z" fill="#e6dfce"/><path d="M60 80L250 10L440 80" fill="none" stroke="#46575d" stroke-width="15"/><rect x="240" y="82" width="75" height="88" fill="#50646b"/><rect x="110" y="90" width="90" height="55" fill="#7798a7"/><path d="M250 170L315 170L420 260H150Z" fill="#c4c8c4"/><circle cx="295" cy="125" r="4" fill="#eee"/><rect x="460" y="110" width="12" height="80" fill="#665c4c"/><circle cx="465" cy="90" r="45" fill="#697789"/></svg><div class="camlabel">${live ? '● LIVE' : '▶ ' + date + ' · ' + clock(minute)} · Ulko-ovi · Simuloitu kuva</div></div>`;
}

// Kodin käyttötilat ja niiden vaikutus laitteisiin
function setMode(m) {
    mode = m;
    if (m === 'Poissa') {
        temp = temp.map(() => 19);
        lights = lights.map(() => false);
    }
    else if (m === 'Yö') {
        temp = temp.map(() => 20);
        lights = lights.map(() => false);
    }
    else {
        temp = [21, 20, 22, 21];
        lights = [true, false, true, false];
    }
    render();
    notify(m + '-tila käytössä');
}

// Ajastuksen luonti ja muokkaus
function scheduleForm(type, index = -1) {
    let old = schedules[index], r = old?.room ?? room;
    modal(index < 0 ? 'Uusi ajastus' : 'Muokkaa ajastusta', `<div class="field"><label>Toiminto</label><strong>${pages[type][1]}</strong></div>${type === 'car' ? '' : `<div class="field"><label for="sr">Huone</label><select id="sr">${rooms.map((x, i) => `<option value="${i}" ${i === r ? 'selected' : ''}>${x}</option>`).join('')}</select></div>`}<div class="field"><label for="st">Aloitusaika</label><input id="st" type="time" value="${old?.time ?? (type === 'car' ? '02:00' : '18:00')}"></div>${type === 'heat' ? `<div class="field"><label for="sv">Tavoitelämpötila (°C)</label><input id="sv" type="number" min="15" max="28" value="${old?.value ?? 19}"></div>` : type === 'light' ? `<div class="field"><label for="sv">Valaistus</label><select id="sv"><option ${old?.value === 'Päälle' ? 'selected' : ''}>Päälle</option><option ${old?.value !== 'Päälle' ? 'selected' : ''}>Pois</option></select></div>` : ''}<div class="field"><label for="repeat">Toistuvuus</label><select id="repeat"><option ${old?.repeat === 'Kerran' ? 'selected' : ''}>Kerran</option><option ${old?.repeat === 'Joka päivä' ? 'selected' : ''}>Joka päivä</option></select></div><div class="row">${btn('Jatka', `reviewSchedule('${type}',${index})`, 'primary')}${btn('Peruuta', 'closeModal()')}</div>`);
}

// Syötteiden tarkistus ja ajastuksen vahvistaminen
function reviewSchedule(type, index) {
    let time = $('st').value, value = $('sv')?.value ?? 'Lataus alkaa';
    if (!time || (type === 'heat' && (!value || +value < 15 || +value > 28))) {
        notify('Tarkista kellonaika ja lämpötila (15–28 °C).');
        return;
    }
    window.pending = { type, room: +($('sr')?.value ?? 0), time, value, repeat: $('repeat').value, enabled: true };
    $('modal').innerHTML = `<h2>Tarkista ajastus</h2><p>${summary(pending)}</p><p>${pending.repeat}</p><div class="row">${btn('Tallenna', `saveSchedule(${index})`, 'primary')}${btn('Peruuta', 'closeModal()')}</div>`;
    translateTree($('modal'));
}

// Ajastuksen yhteenveto
function summary(s) {
    return `${pages[s.type][1]}${s.type === 'car' ? '' : ' · ' + rooms[s.room]} · ${s.value}${s.type === 'heat' ? ' °C' : ''} klo ${s.time}`;
}

// Ajastuksen tallentaminen
function saveSchedule(i) {
    if (i < 0)
        schedules.push(pending);
    else
        schedules[i] = pending;
    closeModal();
    render();
    notify(summary(pending) + ' – tallennettu');
}

// Ajastusten listaus ja hallinta
function list(type) {
    let rows = schedules.map((s, i) => ({ s, i })).filter(x => !type || x.s.type === type);
    return rows.length ? rows.map(({ s, i }) => `<div class="card"><strong>${summary(s)}</strong><p class="muted">${s.repeat} · ${s.enabled ? 'Käytössä' : 'Pois käytöstä'}</p><div class="row">${btn('Muokkaa', `scheduleForm('${s.type}',${i})`)}${btn(s.enabled ? 'Poista käytöstä' : 'Ota käyttöön', `schedules[${i}].enabled=!schedules[${i}].enabled;render();notify('Ajastus päivitetty')`)}${btn('Poista', `deleteSchedule(${i})`)}</div></div>`).join('') : '<p class="muted">Ei ajastuksia.</p>';
}

// Ajastuksen poistamisen vahvistus
function deleteSchedule(i) {
    modal('Poistetaanko ajastus?', `<p>${summary(schedules[i])}</p>${btn('Poista', `schedules.splice(${i},1);closeModal();render();notify('Ajastus poistettu')`, 'danger')} ${btn('Peruuta', 'closeModal()')}`);
}

// Oven avaamisen vahvistus ja yhteyden tarkistus
function unlock() {
    if (!doorOnline) {
        notify('Oveen ei saada yhteyttä. Tarkista verkkoyhteys.');
        return;
    }
    modal('Avataanko ulko-ovi?', (camOnline ? cameraArt() : '<p class="warn">Ovisilmän kuva ei ole saatavilla.</p>') + `<p>Ovi lukittuu automaattisesti 15 sekunnin kuluttua. Toiminto on simuloitu.</p>${btn('Avaa lukitus', 'confirmUnlock()', 'primary')} ${btn('Peruuta', 'closeModal()')}`);
}

// Oven avaaminen ja automaattinen lukitus
function confirmUnlock() {
    locked = false;
    closeModal();
    render();
    notify('Oven lukitus avattu');
    clearTimeout(timer);
    timer = setTimeout(() => {
        locked = true;
        render();
        notify('Ovi lukittu automaattisesti');
    }, 15000);
}

// Simuloitu hätäpuhelu
function emergency() {
    modal('Soita 112', `<p>Oikeassa hätätilanteessa soita 112. Tämä prototyyppi ei yhdistä hätäkeskukseen.</p>${btn('Vahvista simuloitu puhelu', "closeModal();notify('Hätäpuhelu simuloitu – oikeaa puhelua ei tehty')", 'danger')} ${btn('Peruuta', 'closeModal()')}`);
}

// Näkymien muodostaminen ja navigointivalikko
function render() {
    $('nav').innerHTML = Object.entries(pages).map(([p, [icon, name]]) => btn(icon + ' ' + name, `go('${p}')`, p === page ? 'active' : '')).join('');
    let html = `<div class="row between"><div>${page === 'home' ? '<span class="muted">Omakotitalo · 3h + k</span>' : btn('← Etusivu', "go('home')")}</div><span class="pill">Prototyyppi</span></div><h1>${page === 'home' ? 'Tervetuloa kotiin' : pages[page][1]}</h1>`;

    // Etusivu ja kodin tilannekuva
    if (page === 'home') {
        html += card('Kodin tila', `<div class="row between"><span>${leak || fire ? '⚠ Tarkista turvallisuus' : '✓ Turvajärjestelmät kunnossa'}</span><span class="muted">Ulkolämpötila +4 °C</span></div><p class="muted">Valitse kodin käyttötila</p><div class="row">${['Kotona', 'Poissa', 'Yö'].map(m => btn(m, `setMode('${m}')`, m === mode ? 'selected' : '')).join('')}</div>`) + `<div class="grid">${tile('heat', temp[0] + ' °C · Olohuone')}${tile('light', lights.filter(Boolean).length + ' / 4 huonetta päällä')}${tile('car', schedules.find(s => s.type === 'car' && s.enabled) ? 'Lataus klo ' + schedules.find(s => s.type === 'car' && s.enabled).time : '68 % · ' + (connected ? 'Kytketty' : 'Ei kytketty'))}${tile('camera', camOnline ? 'Livekuva ja tallenteet' : 'Ei yhteyttä')}${tile('door', locked ? 'Lukittu' : 'Lukitus avattu')}${tile('fire', fire ? 'Hälytys' : '3 hälytintä kunnossa')}${tile('water', leak ? 'Vuotohälytys' : 'Ei vuotoja · 128,46 m³')}${tile('schedule', schedules.filter(s => s.enabled).length + ' aktiivista')}</div>`;
    }

    // Lämmitys ja valaistus
    if (page === 'heat' || page === 'light') {
        html += roomTabs() + card(rooms[room], page === 'heat' ? `<p class="muted">Tavoitelämpötila</p><div class="row"><button onclick="temp[room]=Math.max(15,temp[room]-1);render();notify('Lämpötila asetettu')">−</button><span class="big">${temp[room]} °C</span><button onclick="temp[room]=Math.min(28,temp[room]+1);render();notify('Lämpötila asetettu')">+</button></div>` : `<p class="big">${lights[room] ? 'Päällä' : 'Pois'}</p>${btn(lights[room] ? 'Sammuta valot' : 'Sytytä valot', "lights[room]=!lights[room];render();notify('Valaistus päivitetty')", 'primary')}`) + card('Ajastus', btn('+ Uusi ajastus', `scheduleForm('${page}')`, 'primary') + list(page));
    }

    // Sähköauton lataus
    if (page === 'car') {
        html += card('Sähköauto', `<div class="big">68 %</div><div class="bar"><span style="width:68%"></span></div><p>${connected ? '✓ Latausjohto kytketty' : '⚠ Autoa ei ole kytketty laturiin.'}</p>${!connected ? '<p class="warn">Kytke johto, jotta ajastettu lataus voi alkaa.</p>' : ''}`) + card('Latauksen ajastus', btn('+ Ajasta lataus', "scheduleForm('car')", 'primary') + list('car'));
    }

    // Kameravalvonta ja tallenteet
    if (page === 'camera') {
        html += card('Ulko-oven kamera', camOnline ? `<div class="row" style="margin-bottom:12px">${btn('Livekuva', 'live=true;render()', live ? 'selected' : '')}${btn('Tallenteet', 'live=false;render()', !live ? 'selected' : '')}</div>${cameraArt()}${live ? '' : `<div class="field"><label for="date">Päivämäärä</label><input id="date" type="date" value="${date}" onchange="date=this.value;render()"></div><div class="field"><label for="seek">Tallenteen kohta: ${clock(minute)}</label><input id="seek" type="range" min="0" max="1439" value="${minute}" oninput="minute=+this.value;this.previousElementSibling.textContent=translate('Tallenteen kohta:')+' '+clock(minute)" onchange="render()"><div class="row between muted"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:59</span></div></div><div class="row"><input aria-label="Hae kellonajalla" id="seektime" type="time" value="${clock(minute)}">${btn('Siirry aikaan', "let v=$('seektime').value.split(':');if(v.length===2){minute=+v[0]*60+ +v[1];render()}", 'primary')}</div><p>Liikehavainnot</p><div class="row">${[480, 930, 1125].map(m => btn(clock(m), `minute=${m};render()`)).join('')}</div><p class="muted">Valitse aika tai liiketapahtuma nähdäksesi tallenteen kohdan. Kuvamateriaali on simuloitu.</p>`}` : `<p class="warn">Kameraan ei saada yhteyttä. Tarkista verkkoyhteys ja yritä uudelleen.</p>${btn('Yritä uudelleen', 'camOnline=true;render();notify(\'Yhteys palautettu\')', 'primary')}`);
    }

    // Ulko-oven lukitus
    if (page === 'door') {
        html += card('Lukituksen tila', `<div class="big">${locked ? '🔒 Lukittu' : '🔓 Avattu'}</div><p>${doorOnline ? 'Yhteys kunnossa' : 'Ei yhteyttä lukkoon'}</p>${btn(locked ? 'Avaa ovi' : 'Lukitse ovi', locked ? 'unlock()' : "if(doorOnline){locked=true;clearTimeout(timer);render();notify('Ovi lukittu')}else{notify('Lukkoon ei saada yhteyttä')}", 'primary')}`) + card('Ovisilmä', camOnline ? cameraArt() : '<p class="warn">Kamerakuva ei ole saatavilla.</p>');
    }

    // Paloturvallisuus
    if (page === 'fire') {
        html += card('Palohälyttimet', rooms.slice(0, 3).map((r, i) => `<p class="row between"><strong>${r}</strong><span class="${fire && i === 0 ? 'warn' : 'pill'}">${fire && i === 0 ? '⚠ Hälytys' : '✓ Kunnossa'}</span></p>`).join('')) + card('Hätätilanne', '<p>Jos havaitset tulipalon, poistu turvallisesti ja soita 112.</p>' + btn('☎ Soita 112', 'emergency()', 'danger'));
    }

    // Vesiturvallisuus ja kulutus
    if (page === 'water') {
        html += card('Vuototunnistimet', `<p>Keittiö · ${leak ? '⚠ Vuoto havaittu' : '✓ Ei vuotoa'}</p><p>Kylpyhuone · ✓ Ei vuotoa</p>${leak ? '<p class="warn">Sulje veden pääventtiili, jos se on turvallista, ja ota yhteys huoltoon.</p>' : ''}`) + card('Vesimittari', '<div class="big">128,46 m³</div><p>Viimeisin lukema · Tänään</p><h2>Kulutus viimeiset 7 päivää</h2><div class="chart">' + [45, 70, 55, 80, 65, 90, 60].map((v, i) => `<div style="height:${v}%" title="Päivä ${i + 1}: ${v * 4} litraa"></div>`).join('') + '</div><div class="row between muted"><span>Ma</span><span>Ti</span><span>Ke</span><span>To</span><span>Pe</span><span>La</span><span>Su</span></div>');
    }

    // Ajastusten yhteinen näkymä
    if (page === 'schedule') {
        html += `<div class="row" style="margin-bottom:16px">${['heat', 'light', 'car'].map(p => btn('+ ' + pages[p][1], `scheduleForm('${p}')`)).join('')}</div>` + list();
    }

    // Käyttöohjeet ja testitilanteet
    if (page === 'help') {
        html += card('Näin käytät Kotini-sovellusta', '<p>Valitse toiminto valikosta. Lämmityksessä ja valaistuksessa valitse ensin huone. Ajastukset voit tarkistaa ja muuttaa Ajastukset-näkymässä. Kameratallenteen voit hakea kellonajalla. Oven avaus ja hätäpuhelu pyytävät vahvistuksen.</p>') + card('Testitilanteet', '<p class="muted">Simuloi poikkeamia käytettävyystestiä varten. Mikään toiminto ei ohjaa oikeita laitteita.</p><div class="row">' + btn(connected ? 'Irrota latausjohto' : 'Kytke latausjohto', 'connected=!connected;render()') + btn(camOnline ? 'Katkaise kamerayhteys' : 'Palauta kamerayhteys', 'camOnline=!camOnline;render()') + btn(leak ? 'Poista vuotohälytys' : 'Simuloi vesivuoto', 'leak=!leak;render()') + btn(fire ? 'Poista palohälytys' : 'Simuloi palohälytys', 'fire=!fire;render()') + btn(doorOnline ? 'Katkaise lukon yhteys' : 'Palauta lukon yhteys', 'doorOnline=!doorOnline;render()') + '</div>');
    }

    // Päivitetään näkymän sisältö
    $('main').innerHTML = html;
    translateTree($('nav'));
    translateTree($('main'));
}

// Sovelluksen käynnistys ja ensimmäisen käyttökerran ohje
setLanguage(language);
if (!sessionStorage.getItem('kotini-ohje')) {
    sessionStorage.setItem('kotini-ohje', '1');
    modal('Tervetuloa Kotini-sovellukseen', '<p>Valitse etusivulta tai valikosta haluamasi toiminto. Ajastukset löytyvät myös yhteisestä näkymästä. Kaikki laitteet ja turvallisuustoiminnot ovat simuloituja.</p>' + btn('Aloita', 'closeModal()', 'primary'));
}
