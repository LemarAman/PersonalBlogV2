// Draws the bright stars above the visitor for the current time.
// The place comes from an IP lookup by GeoJS (https://www.geojs.io). This site stores nothing;
// the result is kept in the visitor's own browser until the tab closes.
// If the lookup fails or is blocked, the chart shows Los Angeles.
(() => {
  const HOME = { name: 'Los Angeles', lat: 34.05, lon: -118.24, zone: 'America/Los_Angeles' };
  let place = null;
  // name: right ascension (hours), declination (degrees), magnitude, colour
  const S = { Sirius:[6.752,-16.72,-1.46,'b'],Canopus:[6.399,-52.7,-.74],Arcturus:[14.261,19.18,-.05,'o'],Vega:[18.616,38.78,.03,'b'],Capella:[5.278,46,.08,'y'],Rigel:[5.242,-8.2,.13,'b'],Procyon:[7.655,5.22,.34],Betelgeuse:[5.919,7.41,.5,'o'],Altair:[19.846,8.87,.77],Aldebaran:[4.599,16.51,.85,'o'],Antares:[16.49,-26.43,1,'o'],Spica:[13.42,-11.16,1,'b'],Pollux:[7.755,28.03,1.14,'y'],Fomalhaut:[22.961,-29.62,1.16],Deneb:[20.69,45.28,1.25],Regulus:[10.139,11.97,1.35,'b'],Polaris:[2.53,89.26,1.98,'y'],
    cas1:[7.577,31.89,1.58],adh:[6.977,-28.97,1.5,'b'],bel:[5.419,6.35,1.64,'b'],aln:[5.604,-1.2,1.7,'b'],alk:[5.679,-1.94,1.77,'b'],min:[5.533,-.3,2.2,'b'],sai:[5.796,-9.67,2.1,'b'],dub:[11.062,61.75,1.8,'y'],mer:[11.031,56.38,2.4],phe:[11.897,53.69,2.4],meg:[12.257,57.03,3.3],ali:[12.9,55.96,1.77],miz:[13.399,54.93,2.2],alkd:[13.792,49.31,1.86,'b'],koc:[14.845,74.16,2.1,'o'],caph:[.153,59.15,2.3],sch:[.675,56.54,2.2,'y'],gam:[.945,60.72,2.2,'b'],ruc:[1.43,60.24,2.7],seg:[1.907,63.67,3.4],mark:[23.079,15.21,2.5],sche:[23.063,28.08,2.4,'o'],alg:[.22,15.18,2.8],alp:[.14,29.09,2.06],mir:[1.162,35.62,2.05,'o'],alm:[2.065,42.33,2.1,'y'],eni:[21.736,9.88,2.4,'o'],ham:[2.12,23.46,2,'y'],she:[1.911,20.81,2.6],eln:[5.438,28.61,1.65,'b'],alc:[3.791,24.11,2.9,'b'],zta:[5.627,21.14,3],mrf:[3.405,49.86,1.8,'y'],algo:[3.136,40.96,2.1],men:[5.992,44.95,1.9],tha:[5.995,37.21,2.6],iau:[4.95,33.17,2.7,'o'],alh:[6.629,16.4,1.9],meb:[6.732,25.13,3],tej:[6.383,22.51,2.9,'o'],was:[7.335,21.98,3.5],mrz:[6.378,-17.96,2,'b'],wez:[7.14,-26.39,1.8,'y'],alu:[7.402,-29.3,2.45,'b'],gom:[7.453,8.29,2.9],den:[11.818,14.57,2.1],algi:[10.333,19.84,2,'o'],zos:[11.235,20.52,2.56],che:[11.237,15.43,3.3],eta:[10.122,16.76,3.5],alph:[9.46,-8.66,2,'o'],dip:[.727,-17.99,2,'y'],menk:[3.038,4.09,2.5,'o'],sad:[20.371,40.26,2.2],gie:[20.77,33.97,2.5,'y'],alb:[19.512,27.96,3.1,'o'],del:[19.75,45.13,2.9],bly:[18.835,33.36,3.5],gly:[18.982,32.69,3.2],tar:[19.771,10.61,2.7,'o'],dsc:[16.006,-22.62,2.3,'b'],sha:[17.56,-37.1,1.6,'b'],sar:[17.622,-43,1.87],esc:[16.836,-34.29,2.3,'o'],iza:[14.75,27.07,2.4,'y'],crb:[15.578,26.71,2.2],ras:[17.582,12.56,2.1],pha:[5.661,-34.07,2.6,'b'],kau:[18.403,-34.38,1.8],nun:[18.921,-26.3,2.05,'b'],elt:[17.943,51.49,2.2,'o'],arn:[5.546,-17.82,2.6],
    'Alpha Centauri':[14.66,-60.83,-.27,'y'],Achernar:[1.629,-57.24,.46,'b'],Acrux:[12.443,-63.1,.77,'b'],had:[14.064,-60.37,.61,'b'],mim:[12.795,-59.69,1.25,'b'],gac:[12.519,-57.11,1.6,'o'],dcr:[12.252,-58.75,2.8,'b'],pea:[20.427,-56.74,1.9,'b'],aln2:[22.137,-46.96,1.7,'b'],mia:[9.22,-69.72,1.7],avi:[8.375,-59.51,1.9,'o'],ank:[.438,-42.31,2.4,'o'],reg:[8.159,-47.34,1.8,'b'],atr:[16.811,-69.03,1.9,'o'] };
  const L = 'Betelgeuse bel,bel min,min aln,aln alk,alk Betelgeuse,alk sai,min Rigel,sai Rigel,dub mer,mer phe,phe meg,meg dub,meg ali,ali miz,miz alkd,caph sch,sch gam,gam ruc,ruc seg,mark sche,sche alp,alp alg,alg mark,alp mir,mir alm,mark eni,ham she,Aldebaran eln,Aldebaran zta,mrf algo,Capella men,men tha,tha eln,eln iau,iau Capella,cas1 Pollux,cas1 meb,meb tej,Pollux was,was alh,Sirius mrz,Sirius wez,wez adh,wez alu,Procyon gom,Regulus eta,eta algi,algi zos,zos den,den che,che Regulus,Deneb sad,sad alb,sad gie,sad del,Vega bly,bly gly,Altair tar,dsc Antares,Antares esc,esc sar,sar sha,Arcturus iza,Acrux gac,mim dcr'.split(',');
  const COLOURS = { b: '#b9d4ff', y: '#ffe9bd', o: '#ffc288' };
  const RADIUS = 226, RAD = Math.PI / 180;
  const figure = document.getElementById('sky');
  const line = (x1, y1, x2, y2, stroke) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}"/>`;

  function draw() {
    const now = Date.now(), lat = place ? place.lat * RAD : 0, days = now / 86400000 - 10957.5, P = {};
    const lst = ((18.697374558 + 24.06570982441908 * days) * 15 + (place ? place.lon : 0)) * RAD;
    for (const [name, [ra, d, mag, colour]] of place ? Object.entries(S) : []) {
      const h = lst - ra * 15 * RAD, dec = d * RAD;
      const alt = Math.asin(Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(h));
      if (alt <= 0) continue;
      const az = Math.atan2(-Math.cos(dec) * Math.sin(h), Math.sin(dec) * Math.cos(lat) - Math.cos(dec) * Math.sin(lat) * Math.cos(h));
      const r = (90 - alt / RAD) / 90 * RADIUS;
      P[name] = { x: 250 - r * Math.sin(az), y: 250 - r * Math.cos(az), size: Math.max(1.3, 4.6 - mag * 1.05), fill: COLOURS[colour] || '#f3f5fb', r };
    }
    let svg = '<circle cx="250" cy="250" r="280" fill="#1a1e29"/>';
    [[226, '#8a93a8'], [150.7, '#3a4256'], [75.3, '#3a4256']].forEach(([r, s]) => { svg += `<circle cx="250" cy="250" r="${r}" fill="none" stroke="${s}"/>`; });
    for (let i = 0; i < 72; i++) {
      const a = i * 5 * RAD, inner = i % 6 ? 221 : 214;
      svg += line(250 + 226 * Math.cos(a), 250 + 226 * Math.sin(a), 250 + inner * Math.cos(a), 250 + inner * Math.sin(a), '#8a93a8');
    }
    L.map((pair) => pair.split(' ')).forEach(([a, b]) => { if (P[a] && P[b]) svg += line(P[a].x, P[a].y, P[b].x, P[b].y, '#6f86b3'); });
    const taken = Object.values(P).map((p) => [p.x - p.size - 2, p.y - p.size - 2, p.x + p.size + 2, p.y + p.size + 2]);
    for (const [name, p] of Object.entries(P)) {
      svg += `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.size.toFixed(2)}" fill="${p.fill}"/>`;
      if (!/^[A-Z]/.test(name) || p.r > 200 || S[name][2] > 1.1 && name !== 'Polaris') continue;
      // Try each side of the star and keep the label position that covers the fewest stars and names.
      const w = name.length * 8.4, gap = p.size + 6;
      const spots = [[p.x + gap, p.y - 8], [p.x - gap - w, p.y - 8], [p.x - w / 2, p.y - gap - 15], [p.x - w / 2, p.y + gap - 1]].map(([x, y]) => [x, y, x + w, y + 16]);
      const clashes = (a) => taken.filter((b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]).length;
      const box = spots.reduce((best, spot) => clashes(spot) < clashes(best) ? spot : best);
      taken.push(box);
      svg += `<text x="${box[0].toFixed(1)}" y="${(box[1] + 13).toFixed(1)}" fill="#c9cedb" font-size="16">${name}</text>`;
    }
    svg += '<g fill="#e8e9ee" font-size="17" font-weight="600" text-anchor="middle"><text x="250" y="-1">N</text><text x="250" y="517">S</text><text x="-10" y="256">E</text><text x="510" y="256">W</text></g>';
    // The caption runs along the rim: the place to the left of S, the date and time to the right.
    svg += '<path id="rim-left" d="M-18.7 292.6A272 272 0 0 0 226.3 521.0" fill="none"/><path id="rim-right" d="M273.7 521.0A272 272 0 0 0 518.7 292.6" fill="none"/><g fill="#e8e9ee" font-size="20" font-weight="600" text-anchor="middle"><text><textPath class="where" href="#rim-left" startOffset="50%"></textPath></text><text><textPath class="when-now" href="#rim-right" startOffset="50%"></textPath></text></g>';
    figure.querySelector('div').innerHTML = `<svg viewBox="-28 -28 556 556" role="img" aria-label="Star chart">${svg}</svg>`;
    if (!place) return;
    const when = new Intl.DateTimeFormat('en-US', { timeZone: place.zone, month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }).format(now);
    figure.querySelector('svg').setAttribute('aria-label', `Star chart of the sky above ${place.name} on ${when}`);
    const where = figure.querySelector('.where'), room = 330;
    where.textContent = `The stars above ${place.name}`;
    if (where.getComputedTextLength() > room) where.textContent = `Above ${place.name}`;
    const long = where.getComputedTextLength();
    if (long > room) where.setAttribute('font-size', (20 * room / long).toFixed(1));
    figure.querySelector('.when-now').textContent = when;
  }

  // Turns a lookup result into a place, or null if it is too vague or malformed to use.
  function toPlace(data) {
    const name = data && (data.city || data.region), lat = Number(data && data.latitude), lon = Number(data && data.longitude);
    if (typeof name !== 'string' || !name || !data.latitude || !data.longitude || !(Math.abs(lat) <= 90) || !(Math.abs(lon) <= 180)) return null;
    try { new Intl.DateTimeFormat('en-US', { timeZone: data.timezone || 'bad' }); } catch { return null; }
    return { name: name.slice(0, 60), lat, lon, zone: data.timezone };
  }

  async function findPlace() {
    try { const saved = JSON.parse(sessionStorage.getItem('sky-place')); if (saved) return saved; } catch {}
    try {
      const reply = await fetch('https://get.geojs.io/v1/ip/geo.json', { signal: AbortSignal.timeout(3000), credentials: 'omit', referrerPolicy: 'no-referrer' });
      const found = reply.ok ? toPlace(await reply.json()) : null;
      if (found) { try { sessionStorage.setItem('sky-place', JSON.stringify(found)); } catch {} return found; }
    } catch {}
    return HOME;
  }

  draw(); // the empty chart, so the page doesn't jump when the stars arrive
  figure.hidden = false;
  findPlace().then((found) => { place = found; draw(); setInterval(draw, 60000); });
})();
