/* Prototipos de distribución. Ejecutar después de preview.cjs desde la raíz. */
const {chromium}=require('playwright-core');
const sharp=require('sharp');
const fs=require('node:fs');
const out='.local/e02-preview/';
fs.copyFileSync(__dirname+'/goaltracker-publica.png',out+'goaltracker-publica.png');
const navigation=fs.readFileSync(out+'script.js','utf8').replace('const index = sections.findLastIndex',`const target = document.querySelector('section:target');
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const index = end && target && target.getBoundingClientRect().top >= 0
        ? sections.indexOf(target)
        : end ? sections.length - 1 : sections.findLastIndex`);
fs.writeFileSync(out+'orden.js',navigation);
const shots=['filo/assets/filo-110-reduction.png','temple/assets/temple-v0.2.2-native.png','brasa/assets/brasa-v2.0.0-native.png','firulet-map/assets/guitar-piano-roll-0.8.0.jpg'];
(async()=>{
  fs.copyFileSync(__dirname+'/distribucion.css',out+'distribucion.css');
  for(const [i,src] of shots.entries()) await sharp('frontend/'+src).resize({width:840,withoutEnlargement:true}).webp({quality:82}).toFile(out+'producto'+i+'.webp');
  await sharp(__dirname+'/trama-laboratorio.png').resize({width:840,withoutEnlargement:true}).webp({quality:90}).toFile(out+'trama-laboratorio.webp');
  const browser=await chromium.launch({channel:'chrome'});
  try {
    for(const first of ['proyectos','experiencia']){
      const p=await browser.newPage({javaScriptEnabled:false});
      await p.setContent(fs.readFileSync(out+'hibrida.html','utf8'));
      await p.evaluate(first=>{
        const q=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
        const style=document.createElement('link');style.rel='stylesheet';style.href='distribucion.css';document.head.append(style);
        const projects=first==='proyectos', other=projects?'experiencia':'proyectos';
        document.title='Ariel Grillo · '+first+' primero';
        q('.intro figure').remove(); q('script[src]').src='orden.js';
        const text=document.createElement('div');text.className='summary';text.append(q('.bio'),q('.actions'));q('.intro').append(text);
        if(projects)q('.actions').prepend(q('.actions a:last-child'));
        const exp=q('#experiencia_compañias'), work=q('#proyectos_personales'), about=q('#acerca');
        const parts=projects?[work,exp]:[exp,work];
        for(const section of [...parts,about,q('#contacto')]){
          q('main').append(section);
          q('.nav-menu').append(q('a.nav-link[href="#'+section.id+'"]').parentElement);
        }
        exp.querySelector('h2').textContent='Experiencia profesional';
        work.querySelector('h2').textContent=projects?'Proyectos':'Proyectos de audio';
        for(const card of exp.querySelectorAll('.project-card')){
          const d=document.createElement('details'),s=document.createElement('summary');
          const date=document.createElement('span');date.textContent=card.querySelector('.project-link').textContent.replace('→','').trim();
          s.append(date,card.querySelector('h3'));d.append(s,card.querySelector('.project-description'),card.querySelector('.project-tech'));card.replaceWith(d);
        }
        const grid=work.querySelector('.projects-grid'),rest=document.createElement('details');
        rest.className='more';rest.innerHTML='<summary>Otros proyectos</summary>';
        const cards=[...grid.querySelectorAll('.project-card')];
        cards.forEach((card,i)=>{
          const a=card.querySelector('a.project-link');
          if(projects && ['https://github.com/arielgrillo/harmonizer','https://github.com/orgs/bucky-cakeshop/repositories'].includes(a.getAttribute('href'))){card.remove();return}
          if(projects && i>=4){
            const title=card.querySelector('h3'),sub=document.createElement('span');
            [title.textContent,sub.textContent]=title.textContent.split(/ · | - /);
            if(title.textContent==='Goal Tracker') sub.textContent='Gestión de objetivos y proyectos';
            const label=document.createElement('div');label.append(title,sub);
            const cover=document.createElement('img');
            cover.src=a.hostname==='trama.arielgrillo.es'?'trama-laboratorio.webp':'goaltracker-publica.png';
            cover.alt='';
            if(a.hostname==='trama.arielgrillo.es') cover.style.objectPosition='center 51%';
            cover.loading='lazy';
            a.replaceChildren(cover,label);
            a.className='product';card.replaceWith(a);return;
          }
          if(i>=4){a.textContent=card.querySelector('h3').textContent+' ↗';rest.append(a);card.remove();return}
          const img=document.createElement('img');img.src='producto'+i+'.webp';img.alt='';img.loading='lazy';
          const title=card.querySelector('h3');title.textContent=['Filo','Temple','Brasa','FIRULET MAP'][i];
          const sub=document.createElement('span');sub.textContent=['Clipper y limitador','Compresor de bus estéreo · Candidato','Saturación · Candidato','Mapa de notas para guitarra'][i];
          const label=document.createElement('div');label.append(title,sub);a.replaceChildren(img,label);a.className='product';card.replaceWith(a);
        });
        const lab=work.querySelector('.cta-button');lab.textContent='Audio DSP Lab · Pruebas y mediciones →';lab.className='lab';
        const wrap=lab.parentElement;grid.after(lab);wrap.remove();
        if(projects) grid.classList.add('all-projects');
        else lab.after(rest);
        q('.social-links p')?.remove();
        const compare=document.createElement('a');compare.href=other+'.html';compare.textContent='Comparar con '+other+' primero →';q('footer .container').append(compare);

      },first);
      fs.writeFileSync(out+first+'.html',await p.content());await p.close();
    }
  }finally{await browser.close()}
})();
