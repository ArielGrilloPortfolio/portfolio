(() => {
  const es = document.documentElement.lang === 'es';
  const num = (n, decimals = 2) => n.toFixed(decimals).replace('.', es ? ',' : '.');
  const plot = document.querySelector('#plot');
  const tone = document.querySelector('#tone');
  const drive = document.querySelector('#drive');
  const modes = document.querySelectorAll('[data-mode]');
  const params = new URLSearchParams(location.search);
  const language = document.querySelector('header a[lang]');
  for (const select of [tone, drive]) {
    const value = params.get(select.id);
    if ([...select.options].some(option => option.value === value)) select.value = value;
  }
  const selected = [...modes].find(b => b.dataset.mode === params.get('mode'));
  let mode = selected ? +selected.dataset.mode : 8;
  function updateLanguageLink() {
    const url = new URL(language.href);
    url.search = new URLSearchParams({tone: tone.value, drive: drive.value, mode});
    url.hash = location.hash;
    language.href = url.href;
  }
  window.addEventListener('hashchange', updateLanguageLink);
  function paint() {
    updateLanguageLink();
    const k = +tone.value, peak = +drive.value;
    modes.forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.mode === mode)));
    const rows = typeof measurements !== 'undefined' && Array.isArray(measurements) ? measurements : [];
    const find = m => rows.find(r => Array.isArray(r) && r[0] === k && r[2] === peak && r[3] === m);
    const row = find(mode), base = find(1);
    const spectrum = m => typeof spectra !== 'undefined' && spectra?.[[k,peak,m].join('-')];
    const validRow = r => r && [4,5,7,8].every(i => Number.isFinite(r[i]));
    const validBins = bins => Array.isArray(bins) && bins.length > 0 &&
      bins.every(pair => Array.isArray(pair) && Number.isFinite(pair[0]) && Number.isFinite(pair[1]));
    if (!validRow(row) || !validRow(base) || !validBins(spectrum(mode)) || !validBins(spectrum(1))) {
      const message = es ? 'Medición no disponible' : 'Measurement unavailable';
      plot.replaceChildren();
      plot.style.display = 'none';
      plot.removeAttribute('aria-label');
      document.querySelector('output').textContent = message;
      document.querySelector('#compare').textContent = '';
      return;
    }
    plot.style.removeProperty('display');
    const width = Math.max(240, plot.clientWidth);
    const right = width - 12, bottom = 210;
    const x = bin => 35 + bin * (right-35) / 4096;
    const y = db => 20 - Math.max(-120,db) * (bottom-20)/120;
    plot.setAttribute('viewBox','0 0 '+width+' 242');
    const line = (a,b,c,d,stroke,w=1) => '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
    const label = (a,b,s,color='#c0bcaf',anchor='start') => '<text x="'+a+'" y="'+b+'" fill="'+color+'" text-anchor="'+anchor+'" font-family="monospace" font-size="11">'+s+'</text>';
    let svg = '';
    for (let db=0;db>=-120;db-=30) svg += line(35,y(db),right,y(db),'#41453c') + label(30,y(db)+4,db,undefined,'end');
    for (let hz=0;hz<=20000;hz+=width<360?10000:5000) {
      const px=x(hz*8192/44100);
      svg+=line(px,20,px,bottom,'#35392f') + label(px,230,hz/1000+'k',undefined,'middle');
    }
    const stems = (m,color) => {
      for (const [bin,db] of spectrum(m)) {
        if (db > -120) svg+=line(x(bin),bottom,x(bin),y(db),color,bin===k?3:1.4);
      }
    };
    if(mode!==1) stems(1,'#858577');
    stems(mode,'#a6d4bb');
    const px=x(row[4]), py=y(row[7]);
    svg+=line(px,bottom,px,py,'#ffb34e',3)+'<circle cx="'+px+'" cy="'+py+'" r="4" fill="#ffb34e"/>';
    svg+=label(px,py-10,num(row[5]/1000)+' kHz','#ffb34e',px>width/2?'end':'start');
    plot.innerHTML=svg;
    const result = mode+'x  ·  '+num(row[8])+' dBc';
    document.querySelector('output').textContent=result;
    plot.setAttribute('aria-label',(es?'Tercer armónico plegado a ':'Folded third harmonic at ')+num(row[5])+' Hz, '+result);
    document.querySelector('#compare').textContent=(es?'Referencia 1x':'1x reference')+' · '+num(base[8])+' dBc. '+(mode===1?(es?'Elegí otro modo para comparar.':'Select another mode to compare.'):(es?'Reducción de ':'Reduction of ')+num(base[8]-row[8])+' dB.');
  }
  function selectMeasurement() {
    const url = new URL(location.href);
    for (const control of [tone, drive]) url.searchParams.set(control.id, control.value);
    url.searchParams.set('mode', mode);
    history.replaceState(history.state, '', url);
    paint();
  }
  modes.forEach(b=>b.onclick=()=>{mode=+b.dataset.mode;selectMeasurement()});
  tone.onchange=drive.onchange=selectMeasurement;
  window.addEventListener('resize',paint);
  paint();
})();
