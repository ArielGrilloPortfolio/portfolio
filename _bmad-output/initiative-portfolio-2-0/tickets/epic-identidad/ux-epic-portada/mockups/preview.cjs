// Ejecutar desde la raíz del repositorio con Node.
const fs = require('node:fs');
const out = '.local/e02-preview';
fs.cpSync('frontend', out, {recursive:true});
for (const file of ['capas.svg','ondas.svg','senal.svg','e02.css']) fs.copyFileSync(__dirname+'/'+file,out+'/'+file);
// Las maquetas históricas se construyeron sobre E01, antes de integrar C1.
const {execFileSync}=require('node:child_process');
for (const name of ['index.html','script.js','styles.css']) {
  fs.writeFileSync(out+'/'+name,execFileSync('git',['show','ea3b557fa43720bde69214b523309351ca075a61:frontend/'+name]));
}
const source = fs.readFileSync(out+'/index.html','utf8');
for(const variant of ['index','audio','hibrida']){
  const audio = variant === 'audio';
  const hybrid = variant === 'hibrida';
  const actions = [
    '<a href="#experiencia_compañias" class="cta-button">Ver experiencia <span aria-hidden="true">↓</span></a>',
    '<a href="#proyectos_personales" class="cta-button">Explorar proyectos <span aria-hidden="true">↓</span></a>'
  ];
  if(audio) actions.reverse();
  const art = hybrid?'senal':audio?'ondas':'capas';
  const hero = `<div class="intro">
    <div class="copy">
      <p class="kicker">${hybrid?'Software y audio DSP':audio?'Desarrollo de software y música':'Arquitectura de software'}</p>
      <h1>Ariel Grillo<span>.</span></h1>
      <p class="lead">${hybrid?'Arquitecto .NET, líder técnico y músico':audio?'Diseño software para quienes hacen música.':'Arquitecto .NET y líder técnico'}</p>
      <p class="bio">${hybrid?'Llevo más de 20 años diseñando sistemas distribuidos y liderando equipos. Como músico, desarrollo plugins de audio y herramientas para explorar la armonía.':audio?'Soy arquitecto de software, músico y compositor. Desarrollo plugins de audio y herramientas para explorar la armonía.':'Desde hace más de 20 años diseño sistemas distribuidos y lidero equipos de desarrollo. También creo herramientas de audio para músicos.'}</p>
      <div class="actions">${actions.join('')}</div>
    </div>
    <figure><img src="${art}.svg" alt="" width="${audio?640:540}" height="${audio?410:440}" style="width:100%;height:auto;display:block">
    <figcaption><span>Fig. 01</span><span>${hybrid?'Procesamiento de señal':audio?'Ondas superpuestas':'Arquitectura en capas'}</span></figcaption></figure>
  </div>`;
  const markup = source.replace(/<title>.*?<\/title>/,'<title>Ariel Grillo · '+(hybrid?'Arquitectura .NET y audio DSP':audio?'Audio DSP':'Arquitectura de software')+'</title>')
    .replace(/<link rel="stylesheet" href="https:.*?>/,'<link rel="stylesheet" href="e02.css?v=abc">')
    .replace('<body>',hybrid?'<body class="hybrid">':audio?'<body class="audio">':'<body>')
    .replace('Mi Portfolio</a>', '<svg class="mark" viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4"><path d="M2 30L15 5L28 30H15L20 20H34V31"/></svg>Ariel Grillo</a>')
    .replace('Acerca de</a>','Perfil</a>').replace('Experiencia en compañías</a>','Experiencia</a>').replace('Proyectos personales</a>','Proyectos</a>')
    .replace('<!-- Sección Inicio -->','<main>')
    .replace(/<div class="hero-content">[\s\S]*?<\/div>/,hero)
    .replace(/<!-- <form[\s\S]*?form> -->/,'')
    .replace(/<i class="fab fa-github"><\/i>/,'GitHub ↗').replace(/<i class="fab fa-linkedin"><\/i>/,'LinkedIn ↗').replace(/<i class="fas fa-envelope"><\/i>/,'info@arielgrillo.es')
    .replace('<!-- Footer -->','</main>').replace('2026 Mi Portfolio','2026 Ariel Grillo');
  fs.writeFileSync(out+'/'+variant+'.html',markup);
}
