const en=document.documentElement.lang==="en"

const $=id=>document.getElementById(id),cv=document.querySelector('canvas'),c=cv.getContext('2d'),colors=['#64f8db','#6fcaff','#ffab52','#85b6ff','#cf9cff','#64f8db'],pos=[[-5,-2.5],[0,-2.5],[5,-2.5],[5,2.5],[0,2.5],[-5,2.5]]
const info=[
[en?"CLAP input":'Entrada CLAP',en?"The host delivers audio in blocks. Filo reads the original controls at the start of each block, then processes one stereo pair at a time.":'El host entrega bloques de audio. Filo lee los controles originales al inicio del bloque y procesa la señal cuadro por cuadro. Cada cuadro reúne las muestras de izquierda y derecha.',en?"Automation":'Automatización',en?"Quality and Character carry sample offsets. New paths warm up before the 5 ms crossfade. The queue supports 1,024 distinct offsets per block.":'Quality y Character incluyen una posición dentro del bloque. Las rutas nuevas llenan el historial antes del fundido de 5 ms. La cola admite 1024 posiciones por bloque.','Filo.cpp · Filo::ProcessBlock'],
[en?"FIR interpolation":'Interpolación FIR',en?"FIR filters estimate samples between existing ones before clipping. Blue columns show the phases contributing to the output.":'Antes del recorte, los filtros FIR calculan muestras intermedias. Las columnas azules representan las fases que se escuchan. Cambiá la calidad arriba para ver cómo varía el trabajo por muestra.',en?"Inside the CPU":'Dentro de la CPU',en?"SSE2 and AVX2 process multiple values per instruction. Vector width and oversampling factor are independent.":'El motor puede elegir rutinas SSE2 o AVX2 según el procesador. Estas instrucciones vectoriales permiten operar con varios datos a la vez. El ancho del vector y el factor de oversampling son independientes.','stereo.cpp · Stereo::select / fir_avx2.cpp / filo_route.h'],
[en?"Clipper":'Clipper',en?"Drive boosts the input. Clip Threshold sets the clipping level. Knee controls the transition width. A zero knee gives a hard cut. Trim adjusts the output.":'Drive aumenta el nivel antes del recorte. Clip Threshold fija el umbral y Knee define el ancho de la transición. Con Knee en cero, el corte es duro. Trim ajusta el nivel después de la curva.',en?"Why oversample?":'¿Por qué sobremuestrear?',en?"Clipping creates harmonics. Above half the sample rate they can fold back into the audible band. A higher internal rate leaves room to filter them at an added CPU cost.":'El recorte genera armónicos. Los que superan la mitad de la frecuencia de muestreo pueden reaparecer como tonos ajenos a la señal. Procesar a mayor frecuencia deja más espacio para filtrarlos, a costa de CPU.','stereo.cpp · ClipCurve / Stereo::shape'],
[en?"Downsampling":'Retorno a base',en?"The return filter attenuates high frequencies before reducing the sample rate, limiting the amount of energy that folds into the audible band.":'El filtro de salida atenúa el contenido por encima de la banda útil antes de reducir la frecuencia de muestreo. Así se evita que parte de esos armónicos se pliegue sobre el audio audible.',en?"Time alignment":'Alineación temporal',en?"Classic aligns the 1× path with the other modes. Quality changes blend aligned paths gradually. The limiter always runs at the project rate.":'La ruta 1× se alinea con los demás modos. Al cambiar de calidad, el motor combina las rutas alineadas con pesos graduales. El limitador recibe siempre la frecuencia del proyecto.','stereo.cpp · phases / weights / base'],
[en?"Limiter":'Limitador',en?"The original limiter uses the larger of the two channel peaks. Above Threshold it reduces both channels equally to preserve the stereo image. Release controls recovery.":'El limitador original toma el pico más alto entre ambos canales. Si supera Threshold, reduce la ganancia de los dos por igual para mantener la imagen estéreo. Release controla la recuperación.',en?"Internal ceiling":'Techo interno',en?"The engine uses a −1 dB reference. A later gain stage applies the selected Ceiling. Even at 8× the limiter runs at the base rate.":'El motor usa una referencia interna de −1 dB. El valor de Ceiling que elegís se aplica mediante una escala posterior. El limitador trabaja a frecuencia base incluso en 8×.','Processor.h · Processor::process / stereo.cpp · controls'],
[en?"Output protection":'Protección y salida',en?"After limiting, a detector estimates seven points between consecutive samples. A 160-frame delay gives the gain correction time to anticipate peaks.":'Después del limitador, un detector estima siete puntos entre muestras consecutivas. La señal se demora 160 muestras para que la compensación pueda anticipar los picos y suavizar la reducción de ganancia.',en?"Margin and bypass":'Margen y bypass',en?"The nominal margin is 0.30 dB. Intersample peaks can still exceed the ceiling. With both stages off the dry path retains the reported latency.":'El margen nominal es 0,30 dB. Aun así pueden aparecer picos entre muestras por encima del techo. Con ambas etapas apagadas, la ruta seca conserva la latencia declarada.','stereo.cpp · detect7 / envelope / ceilingQueue / dry']]
let classicQuality=8,q=8,i=0,t=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const parts=[
[
[en?"Block":'Bloque',en?"The host passes buffers and a frame count to ProcessBlock. A 64-frame stereo block contains 64 samples per channel.":'El host llama a ProcessBlock con los buffers y la cantidad de cuadros. Un bloque de 64 cuadros estéreo contiene 64 muestras por canal.','ProcessBlock'],
[en?"Parameters":'Parámetros',en?"The ten original controls are read at block start. Ramps smooth changes to values such as Drive and Knee.":'Los diez controles originales se leen al comenzar el bloque. El motor prepara rampas para suavizar cambios de valores como Drive y Knee.','Values / automateStereo'],
[en?"Events":'Eventos',en?"A Quality event at offset 20 starts the transition at frame 20, counting from zero.":'Quality viaja con un desplazamiento en muestras. Por ejemplo, un evento en la posición 20 empieza a cambiar la calidad al procesar el cuadro 20, contando desde cero.','events / selectQuality'],
[en?"L/R pair":'Par L y R',en?"A latency-matched circular buffer stores a dry copy. A second history feeds the clipper.":'Cada paso reúne izquierda y derecha en un par. Se guarda una copia seca en un búfer circular ajustado a la latencia y otra en el historial que alimenta al clipper.','processFrame / dry / inputs']],
[
[en?"History":'Historial',en?"Each filter combines 129 stereo pairs with coefficients for the desired time position.":'El motor conserva 129 pares estéreo. Cada filtro combina muestras del historial con coeficientes que dependen de la posición temporal deseada.','inputs / taps'],
[en?"Phases":'Fases',en?"There are eight positions per interval. All eight histories stay current even when only some phases contribute to the output.":'Hay ocho posiciones posibles por intervalo. El motor mantiene al día los historiales de las ocho, incluso cuando solo algunas contribuyen a la salida.','interpolate8 / dot'],
[en?"SIMD":'SIMD',en?"SSE2 uses 128-bit registers. AVX2 supports 256 bits. These hold two or four double-precision values respectively.":'SSE2 usa registros de 128 bits y AVX2 permite trabajar con 256 bits. En doble precisión caben dos o cuatro valores. La elección de rutina depende del procesador y de la ruta disponible.','dispatchStereo / fir_avx2.cpp'],
[en?"1× path":'Ruta 1×',en?"The base path uses the center sample with a delay of 64 frames. Other paths prepare interpolated samples in parallel.":'La rama base usa la muestra central del historial, con 64 cuadros de retardo. En paralelo, las otras ramas preparan las muestras interpoladas para el recorte.','history[64] / base']],
[
[en?"Drive":'Drive',en?"Gain is 10 raised to Drive/20. At +6 dB an input of 0.4 becomes approximately 0.80 before clipping.":'La ganancia de entrada se calcula como 10 elevado a Drive/20. Con +6 dB, una muestra de 0,4 pasa a valer aproximadamente 0,80 antes del recorte.','driveDb / driveGain'],
[en?"Threshold":'Umbral',en?"Each channel is shaped separately. At −3 dB with a 2 dB knee, the transition starts at −4 dB and ends at −2 dB.":'La curva trabaja con la magnitud de cada canal. Con umbral de −3 dB y Knee de 2 dB, la transición empieza en −4 dB y termina en −2 dB.','ClipCurve::configure'],
[en?"Knee":'Knee',en?"Below the knee, magnitude stays unchanged. Inside it, a quadratic curve in dB smooths the slope. Above it, the level is capped at the threshold.":'Por debajo de la zona de transición la magnitud se conserva. Dentro de ella, la curva cuadrática en dB suaviza el cambio de pendiente. Por encima, la salida queda en el umbral.','ClipCurve::apply'],
[en?"Trim and mix":'Trim y mezcla',en?"The engine restores polarity and applies Trim. A ramp blends dry and processed samples when Clip switches on or off.":'Se recupera el signo de cada muestra y se aplica Trim. Al activar o apagar Clip, una rampa mezcla progresivamente la señal procesada con la señal sin recorte.','shape / clipMix']],
[
[en?"FIR history":'Memoria FIR',en?"Each phase stores clipped samples. The return filter combines them over time to reduce aliasing during downsampling.":'Cada fase guarda su propio historial de muestras recortadas. El filtro de retorno combina esas muestras en el tiempo para reducir el contenido que se plegaría al bajar la frecuencia.','phases / dot'],
[en?"Weights":'Pesos',en?"At steady state, 2× uses two phases weighted by 1/2, 4× uses four weighted by 1/4 and 8× uses eight weighted by 1/8. The base path has its own filter.":'En régimen estable, 2× combina dos fases con peso 1/2, 4× combina cuatro con peso 1/4 y 8× combina ocho con peso 1/8. La rama 1× tiene su propio filtro.','odd / even / fourth'],
[en?"Crossfade":'Transición',en?"Output weights change over about 5 ms, or 240 frames at 48 kHz. Overlapping phases share computations.":'Durante el cambio de calidad, los pesos de salida evolucionan en unos 5 ms. A 48 kHz son 240 cuadros. Las ramas comparten los cálculos de las fases coincidentes.','quality / weights'],
[en?"Alignment":'Alineación',en?"64 history frames plus 64 frames of FIR delay give 128 frames. Aligned paths deliver one stereo pair per frame.":'En la rama base, 64 cuadros de historial más 64 de retardo FIR suman 128. Las ramas quedan alineadas antes de entregar un par por cuadro al limitador.','baseHistory / mixed / down']],
[
[en?"L/R peak":'Pico L y R',en?"The larger absolute value drives gain reduction. For L = −0.9 and R = 0.3 the linked peak is 0.9.":'Se compara el valor absoluto de ambos canales. Si L vale −0,9 y R vale 0,3, la magnitud que gobierna el limitador es 0,9.','peak'],
[en?"Attack":'Ataque',en?"Above threshold the gain is capped at threshold divided by peak. A threshold of 0.5 and a peak of 1 give at most 0.5 before output scaling.":'Si el pico supera el umbral, la ganancia queda limitada por umbral dividido por pico. Con un umbral lineal de 0,5 y un pico de 1, se aplica como máximo 0,5 antes de la escala de salida.','limiterGain'],
[en?"Release":'Release',en?"As the peak falls, gain can recover toward unity. Release and sample rate determine the recovery factor shared by both channels.":'Cuando el pico baja, la ganancia puede volver hacia 1. El factor de recuperación depende de Release y de la frecuencia del proyecto. Ambos canales comparten la misma evolución.','recovery'],
[en?"Scaling":'Escala',en?"The engine applies the internal ceiling-to-threshold ratio, clamps to −1 dB and blends according to the Limit switch.":'La señal limitada se multiplica por la relación entre el techo interno y el umbral. Luego se acota al techo interno de −1 dB y se mezcla según el estado de Limit.','ceiling / limitWet']],
[
[en?"Detector":'Detector',en?"Seven 64-tap filters estimate points between samples. The detector looks back 32 frames on an 8× grid independent of clipper quality.":'Siete filtros de 64 coeficientes estiman puntos entre muestras. El detector examina la señal 32 cuadros atrás, con una grilla 8× independiente de la calidad del clipper.','detect7 / detector'],
[en?"Envelope":'Envolvente',en?"The largest stereo peak determines gain reduction. A −1 dB reference and a nominal 0.30 dB margin leave room for reconstructed peaks.":'El mayor pico estéreo determina cuánto reducir la ganancia. La referencia interna de −1 dB y el margen nominal de 0,30 dB dejan espacio para los picos reconstruidos.','level / envelope'],
[en?"Lookahead":'Anticipación',en?"The engine averages 129 gain values in dB. The detector takes 32 frames and averaging spans another 128 intervals, giving 160 frames in total.":'Se promedian 129 valores de ganancia en dB. Los 32 cuadros del detector y los 128 intervalos del promedio explican el retardo adicional de 160 cuadros.','gainSum / delay[160]'],
[en?"Output":'Salida',en?"Scaling follows Ceiling. The protected signal blends with the aligned dry copy. Metering is delayed to match the output.":'La escala sigue el Ceiling elegido. La señal protegida se mezcla con la copia seca alineada. Los medidores también se retrasan para representar el instante correspondiente.','ceilingQueue / wet / reading']]
]
let inside=false,part=0,focused=false,rotate=false
let previousView
function mode(v){rotate=v;for(let id of ['pan','turn']){let active=(id==='turn')===v;$(id).classList.toggle('on',active);$(id).setAttribute('aria-pressed',active)}}
$('pan').onclick=()=>mode(false);$('turn').onclick=()=>mode(true);mode(false)
$('guide').onclick=()=>$('help').showModal()
function toggle(){
if(inside){inside=false;[X,Z,K]=previousView;update()}
else expand(i)
}
function expand(n){
if(!inside)previousView=[X,Z,K]
i=n;part=0;inside=true;[X,Z]=pos[i];K=1.12;update()
}
$('closeLab').onclick=toggle
$('open').onclick=$('crumb').onclick=toggle
function back(){if(inside)toggle();else reset()}
const baseParts=parts.map(row=>row.map(entry=>entry.slice()))
function configureCharacter(){
 const mode=$('character').value, fixed=mode!=='Classic', clear=mode==='Transparent'
 const rate=+$('rate').value, w=Math.round(49*rate/48000), taps=rate===44100?65:49
 const clip=Math.max(128,w+taps-1), total=clip+160
 q=fixed?8:classicQuality
 for(const button of $('quality').children)button.disabled=fixed
 const fir=taps===49?'FIR49 · Kaiser':clear?'FIR65 · Kaiser':'FIR65 · Remez'
 const time=(w*1000/rate).toFixed(3).replace('.',en?'.':',')+' ms'
 const look=en?`A linked peak detector looks ahead ${w} frames (${time}). ${mode} applies ${clear?'100%':'65%'} of its smoothed reduction in dB before clipping.`:`El detector estéreo anticipa ${w} cuadros (${time}). ${mode} aplica el ${clear?'100':'65'} % de la reducción suavizada en dB antes del recorte.`
 for(const j of [1,2,3])parts[j]=baseParts[j].map(entry=>entry.slice())
 if(fixed){
  parts[1][0]=[fir,en?`Each of eight phases uses ${taps} coefficient slots per channel.`:`Cada una de las ocho fases usa ${taps} posiciones de coeficientes por canal.`,'Engine::filter']
  parts[1][3]=['8×',en?'All eight phases contribute. Classic remembers its own Quality setting.':'Se usan las ocho fases. Classic conserva la calidad que elegiste.','Engine::tick']
  parts[2][1]=[en?'Lookahead':'Anticipación',look,'State::reduction']
  if(clear)parts[2][2]=[en?'Safety clamp':'Tope de seguridad',en?'Knee is disabled. After gain reduction, any remaining overshoot is clamped at the threshold.':'Knee queda desactivado. Después de reducir la ganancia, los picos que superan el umbral se recortan en ese límite.','Engine::tick']
  parts[3][2]=[en?'Crossfade':'Transición',en?'The next path fills its history before a 5 ms crossfade.':'La nueva ruta llena su historial antes del fundido de 5 ms.','CharacterBus::tick']
 }
 parts[3][3]=[en?'Alignment':'Alineación',(fixed?`${taps-1} FIR + ${w} + ${clip-w-taps+1}`:`128 + ${clip-128}`)+` = ${clip}`+(en?' frames before limiting.':' cuadros antes del limitador.'),'CharacterBus::tick']
 return {mode,fixed,clear,clip,total,fir,look,w}
}
function update(){
const cfg=configureCharacter()

showLab()
let n=inside?part:i
$('crumb').hidden=!inside
$('open').textContent=inside?(en?'← Back to stages':'← Volver a las etapas'):(en?'Explore components ↗':'Abrir interior ↗')
document.querySelector('h1').textContent=inside?info[i][0]:(en?'Signal architecture':'Arquitectura de la señal')
document.querySelector('#intro small').textContent=inside?(en?'Stage 0':'Etapa 0')+(i+1)+(en?' / Components':' / Vista interna'):(en?'01 — 06 / 3D map':'01 — 06 / Mapa 3D')
document.querySelector('aside small').textContent=inside?(en?'Components':'Componentes'):(en?'Explore stages':'Explorar etapas')
for(let b of $('index').children){b.hidden=inside&&+b.value>3;b.title=b.hidden?'':(inside?parts[i]:info)[+b.value][0]}

let r=+$('rate').value,f=n=>(''+n/1000).replace('.',en?'.':',')+' kHz',a=info[i]
document.body.style.setProperty('--a',colors[i])
;['title','detail','sub','more','src'].forEach((id,j)=>$(id).textContent=a[j])
$('step').textContent='0'+(i+1)+' / 06'
$('lat').textContent=cfg.total+(en?' samples · ':' muestras · ')+(cfg.total*1000/r).toFixed(2).replace('.',en?'.':',')+' ms'
$('read').textContent=[f(r)+' · L + R',q===1?(en?'1× · Direct path':'1× · Ruta directa'):f(r)+' → '+f(r*q),q+'× · '+f(q*r),q===1?(en?'1× · Alignment delay':'1× · Retardo de alineación'):f(r*q)+' → '+f(r),f(r)+(en?' · Stereo linked':' · Estéreo enlazado'),f(r)+' · '+cfg.clip+(en?' + 160 samples':' + 160 muestras')][i]
if(i===2)$('read').textContent=cfg.mode+' · '+$('read').textContent
if(cfg.fixed && [1,2,3].includes(i)){
 $('detail').textContent=i===2?cfg.look:info[i][1].split(' Cambiá')[0]
 $('sub').textContent=cfg.fir+' · 8×'
 $('more').textContent=i===2?parts[2][2][1]:parts[3][3][1]
 $('src').textContent='character_engine.h · Engine::tick'
}
if(q===1&&i===1)$('detail').textContent=(en?'At 1× the clipper uses the original samples. Select a higher quality to hear the interpolated path.':'En 1× el clipper recibe las muestras originales sin interpolación. Elegí 2×, 4× u 8× para activar las fases del filtro FIR y aumentar la frecuencia interna.')
if(q===1&&i===3)$('detail').textContent=(en?'At 1× the base FIR aligns the path without reducing the rate.':'En 1× no hace falta reducir la frecuencia. La rama base pasa por su FIR de alineación y se sincroniza con las rutas filtradas para mantener constante la latencia.')
$('prev').disabled=!i;$('next').textContent=i===5?(en?'Back to map ↺':'Volver al mapa ↺'):(en?'Next →':'Siguiente →')
$('pause').textContent=paused?(en?'Play':'Animar'):(en?'Pause':'Pausa')
if(inside){
let [name,desc,ref]=parts[i][part]
$('title').textContent=name;$('detail').textContent=desc;$('src').textContent=(i===0&&part<3?'Filo.cpp':i===4?'Processor.h':'stereo.cpp')+' · '+ref
$('step').textContent='0'+(part+1)+' / 04';$('prev').disabled=!part;$('next').textContent=part===3?(en?'Back ↺':'Volver ↺'):(en?'Next →':'Siguiente →')
$('sub').textContent=(en?'Current settings':'En esta configuración')
$('more').textContent=[(en?'Block rate ':'El bloque se recorre a ')+f(r)+(en?'. Quality transition in frames: ':'. La transición de calidad dura unos ')+Math.round(r*.005)+(en?' frames.':' cuadros.'),q===1?(en?'The base path is audible. Interpolated histories remain current.':'Se escucha la ruta base. Las fases interpoladas mantienen sus historiales.'):(en?'Active phases at ':'Fases que contribuyen en ')+q+'×: '+Array.from({length:q},(_,k)=>k*8/q).join(', ')+'.',(en?'Clipping rate ':'El recorte audible trabaja a ')+f(r*q)+'.',(en?'Signal returns to ':'La señal vuelve a ')+f(r)+(en?' with ':' con ')+(cfg.clip*1000/r).toFixed(2)+(en?' ms total delay.':' ms de retardo acumulado.'),(en?'Limiter rate ':'El limitador recibe ')+f(r)+(en?', even at ':', independientemente del modo ')+q+'×.',(en?'Added protection delay ':'La protección añade ')+(160000/r).toFixed(2)+(en?' ms. Detector grid ':' ms. El detector estima puntos a ')+f(r*8)+'.'][i]
}
if(inside && cfg.fixed && [1,2,3].includes(i)){
 $('src').textContent=(i===3&&part>=2?'character_bus.h':'character_engine.h')+' · '+parts[i][part][2]
 $('more').textContent=cfg.fir+' · '+cfg.mode+' · 8× · '+cfg.w+(en?' frames ahead':' cuadros de anticipación')
}
for(let b of document.querySelectorAll('nav button,#index button')){let on=b.parentNode.id==='index'?+b.value===n:+b.value===q;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}
}
for(let id of ['index','quality'])for(let n of id==='index'?info.keys():[1,2,4,8]){
let b=document.createElement('button');b.value=n;b.textContent=id==='index'?'0'+(n+1):n+'×';b.title=id==='index'?info[n][0]:(en?'Quality ':'Calidad ')+n+'×';b.onclick=()=>{if(id==='index')visit(n);else{classicQuality=n;update()}};$(id).append(b)}
$('rate').onchange=$('character').onchange=update
$('pause').onclick=()=>{paused=!paused;update()}


let W,H,S,x=0,z=0,yaw=.32,pitch=.77,zoom=1,X=0,Z=0,Y=.32,P=.77,K=1,hits=[],faces=[],drag,keys={}
function resize(){W=cv.clientWidth;H=cv.clientHeight;let d=Math.min(devicePixelRatio,2);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);draw()}
new ResizeObserver(resize).observe(cv)
function visit(n){if(inside)part=n;else{i=n;focused=true;[X,Z]=pos[n];K=2.25;P=.7}update()}
function resetView(){focused=false;X=Z=0;K=1;P=.77;Y=.32}
function reset(){inside=false;resetView();update()}
$('home').onclick=reset;$('prev').onclick=()=>visit(Math.max(0,(inside?part:i)-1));$('next').onclick=()=>inside?(part===3?toggle():visit(part+1)):i===5?(i=0,reset()):visit(i+1)
function mag(v){K=Math.min(4,Math.max(.55,K*v))}
$('plus').onclick=()=>mag(1.25);$('minus').onclick=()=>mag(.8)
cv.onwheel=e=>{e.preventDefault();mag(Math.exp(-e.deltaY*.001))};cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.offsetX,e.offsetY,Y,P,X,Z,rotate||e.button===2,A,B,C,S,e.button]}
cv.onpointermove=e=>{if(drag){if(!drag[6]){
const dx=(e.offsetX-drag[0])/drag[10],dz=(e.offsetY-drag[1])/(drag[9]*drag[10])
X=drag[4]-dx*drag[7]-dz*drag[8];Z=drag[5]+dx*drag[8]-dz*drag[7];return}Y=drag[2]+(e.offsetX-drag[0])*.008;P=Math.max(.35,Math.min(1.35,drag[3]+(e.offsetY-drag[1])*.006))}else cv.style.cursor=hit(e)?'pointer':'grab'}
function hit(e){return hits.find(([u,v,n,w,h])=>Math.abs(u-e.offsetX)<w&&Math.abs(v-e.offsetY)<h)}
cv.oncontextmenu=e=>e.preventDefault();cv.onpointerup=e=>{if(drag&&!drag[11]&&Math.hypot(e.offsetX-drag[0],e.offsetY-drag[1])<6){let b=hit(e);if(b){if(inside&&b[2]===i)toggle();else expand(b[2])}}drag=null};cv.onpointercancel=()=>drag=null
onkeydown=e=>{if($('help').open||e.target.tagName==='SELECT'||e.ctrlKey||e.altKey||e.metaKey)return;let k=e.key.toLowerCase();keys[k]=1;if(k==='escape')back();if(k==='i'&&!e.repeat)toggle();if(/^[1-6]$/.test(k)&&(!inside||+k<5))visit(+k-1)}
onkeyup=e=>keys[e.key.toLowerCase()]=0;onblur=()=>keys={}
let A,B,C,D,lift=0
function proj(a,b,h=0){a-=x;b-=z;let d=b*A+a*B;return [W/2+(a*A-b*B)*S,H*.52+lift+(d*C-h*D)*S,(d*D+h*C)]}
function line(a,b,col,w){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function dot(a,b,r,col){c.beginPath();c.arc(a,b,r,0,7);c.fillStyle=col;c.fill()}
function box(a,b,h,w,d,l,col,side='#233b4b'){
let p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>proj(a+w*u/2,b+d*v/2,h)),r=p.map(([u,v,t])=>[u,v-l*D*S,t+l*C])
function face(f,color){faces.push([f.reduce((s,v)=>s+v[2],0)/4,f,color])}
for(let j of [A>0?2:0,B>0?1:3]){let k=(j+1)%4;face([p[j],p[k],r[k],r[j]],j%2?'#152632':side)}
face(r,col)}
function draw(){
let nodes=pos,active=i,tint=n=>colors[n]
A=Math.cos(yaw);B=Math.sin(yaw);C=Math.sin(pitch);D=Math.cos(pitch);S=zoom*Math.min(W/17.6,(H-95)/11.5,inside?Math.max(14,(H-410)/5):Infinity)
lift=inside?Math.min(H-85-S,Math.max(H*.69,$('lab').offsetHeight+S*1.6+46))-H*.52:0
c.clearRect(0,0,W,H);faces=[];hits=[]
for(let m=-32;m<=32;m++){let col=m%5?'#29455655':'#40647966';line(proj(m,-32),proj(m,32),col,1);line(proj(-32,m),proj(32,m),col,1)}
for(let j=0;j<nodes.length-1;j++){
let [a,b]=nodes[j],[u,v]=nodes[j+1],col=tint(j)
for(let k of [-.11,.11]){
let f=p=>proj(a+(u-a)*p+(u===a?k:0),b+(v-b)*p+(u===a?0:k),.08)
line(f(0),f(1),'#06131e',S*.14);line(f(0),f(1),col,1.6)
for(let l=0;l<3;l++){let [g,h]=f((t*.34+l/3)%1);dot(g,h,5,col+'44');dot(g,h,2,'white')}
}}
nodes.forEach(([a,b],n)=>{
let col=tint(n)
function cube(u,v,h,w,d,l,color,side){box(a+u,b+v,h,w,d,l,color,side)}
let [g,h]=proj(a,b),gl=c.createRadialGradient(g,h,0,g,h,S*2.6);gl.addColorStop(0,col+(active===n?'55':'22'));gl.addColorStop(1,col+'00');c.fillStyle=gl;c.fillRect(g-S*3,h-S*3,S*6,S*6)
cube(0,0,0,3.35,2.52,.23,active===n?col:'#476172')
cube(0,0,.23,3.2,2.38,.14,'#203646')
cube(0,0,.37,2.84,2,.07,'#0b1720')
for(let k=-5;k<=5;k++)cube(k*.25,1.09,.38,.13,.09,.04,col)
if(n===0||n===5){
for(let j of [-1,1])for(let k=0;k<8;k++){let active=k<5+2*Math.sin(t*3+j);cube(j*.59,.7-k*.2,.45,.82,.13,.09+k*.105,active?col:'#304657',active?'#227d78':'#1c3440')}
}else if(n===1||n===3){
for(let j=0;j<8;j++){let active=j%(8/q)===0,u=(j-3.5)*.32,l=active?.6+.76*Math.sin((j+1)*.34):.1
cube(u,0,.45,.235,1.47,l,active?col:'#304657',active?'#316495':'#18232b')
}}else if(n===2){
for(let j=-6;j<=6;j++){let l=Math.min(1.18,.18+1.6*Math.cos(j*.24));cube(j*.2,0,.45,.157,1.32,l,col,'#a75220')}
}else{
for(let j of [-1,1]){cube(j*.97,0,.45,.37,1.48,1.3,'#b98bf5','#62428d')}
for(let j=-3;j<=3;j++)cube(j*.2,0,.45,.15,1,.59+.19*Math.sin(t*3+j),col,'#7157a3')
cube(0,0,1.74,2.32,.34,.12,'#f3d9ff','#a27bd6')
}
})
faces.sort((a,b)=>a[0]-b[0]);for(let [,f,col] of faces){c.beginPath();for(let p of f)c.lineTo(p[0],p[1]);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#07121c88';c.lineWidth=.6;c.stroke()}
let occupied=[]
for(let n of [active,...nodes.map((_,j)=>j).filter(j=>j!==active)]){
let [a,b]=nodes[n],[u,v]=proj(a,b,1),col=tint(n);hits.push([u,v,n,S*1.52,S*1.1])
let label='0'+(n+1)+'  '+info[n][0],fs=W<600?10:12;c.font='bold '+fs+'px Arial';let w=c.measureText(label).width+20
let h=!inside&&W<600?v+(b<0?-1:1)*(S*1.58+12):v+S*1.59+6
if(u<0||u>W||v<0||v>H||inside&&n!==i&&Math.abs(u-W/2)<82&&v<H*.69)continue
let g=Math.max(w/2+3,Math.min(W-w/2-3,u));h=Math.min(H-72,h)
if(occupied.some(([x,y,d])=>Math.abs(x-g)<(w+d)/2+2&&Math.abs(y-h)<26)){label='0'+(n+1);w=30;h=v}
occupied.push([g,h,w]);hits.unshift([g,h,n,w/2+2,14])
c.beginPath();c.roundRect(g-w/2,h-12,w,24,5);c.fillStyle=n===active?col:'#0a141ef5';c.fill();c.strokeStyle=col+'aa';c.stroke();c.fillStyle=n===active?'#07151a':col;c.textAlign='center';c.fillText(label,g,h+4)
}
if(inside){
const mode=$('character').value, fixed=mode!=='Classic', clear=mode==='Transparent'
const panel=$('lab'),[u,v]=proj(...pos[i],1.9),w=panel.offsetWidth,h=panel.offsetHeight
const left=Math.min(W-w-6,Math.max(6,u-w/2)),top=Math.max(6,Math.min(H-h-70,v-h-40))
panel.style.left=left+'px';panel.style.top=top+'px'
line([left+w/2,top+h],[u,v],colors[i],1.5);dot(u,v,4,colors[i])
}}
let last=0,stamp=''
function frame(now){
requestAnimationFrame(frame);let dt=Math.min(.06,(now-last)/1000);if(dt<.026)return;last=now
if(!paused)t+=dt
let f=((keys.d||0)-(keys.a||0))*dt*6/K,g=((keys.s||0)-(keys.w||0))*dt*6/K
Y+=((keys.e||0)-(keys.q||0))*dt*1.6
X=Math.max(-9,Math.min(9,X+f*A+g*B));Z=Math.max(-7,Math.min(7,Z+g*A-f*B))
let r=1-Math.exp(-dt*10);x+=(X-x)*r;z+=(Z-z)*r;yaw+=(Y-yaw)*r;pitch+=(P-pitch)*r;zoom+=(K-zoom)*r;let state=[x,z,yaw,pitch,zoom,W,H,q,i,t,part,+inside,inside?$('lab').offsetHeight:0].map(v=>v.toFixed(5)).join();if(state!==stamp)draw();stamp=state}
const gain=d=>10**(d/20),db=a=>20*Math.log10(Math.max(1e-10,Math.abs(a))),clamp=a=>Math.min(1,Math.max(0,a))
const threshold=[(en?'Threshold':'Umbral'),-18,0,-6,'dB',.5],level=[(en?'Level':'Nivel'),-18,6,0,'dB',.5],tone=[(en?'Cycles':'Ciclos'),1,12,3],ceiling=['Ceiling',-18,0,-1,'dB',.5]
function bend(x,T,K){
const d=db(x)-T
if(d<=-K/2)return x
if(d>=K/2)return Math.sign(x)*gain(T)
return x*gain(-((d+K/2)**2)/(2*K))
}
// Cada fila define controles, leyendas y la operación matemática del ejemplo.
const demos=[
[[(en?'Block':'Bloque'),8,128,32,'frames',8],tone,(en?'Signal · Block start':'Señal · Inicio de bloque'),(en?'n = block × B + position':'n = bloque × B + posición'), (n,a,b)=>[wave(n,b),n%a===0?1:0]],
[['Drive',-12,18,6,'dB'],[(en?'Ramp':'Rampa'),1,100,35,'frames'],(en?'Target · Smoothed gain':'Objetivo · Ganancia suavizada'),(en?'g[n] = 10^(Drive × min(1,n/N) / 20)':'g[n] = 10^(Drive × mín(1,n/N) / 20)'),(n,a,b)=>[gain(a),gain(a*clamp(n/b))]],
[[(en?'Event':'Evento'),0,100,24,'frames'],[(en?'Change':'Cambio'),1,8,5,'ms'],(en?'Event · New path weight':'Evento · Peso de la nueva ruta'),(en?'w = clamp((n − event) / (ms × Fs / 1000), 0, 1)':'w = acotar((n − evento) / (ms × Fs / 1000), 0, 1)'),(n,a,b,r)=>{let j=n*2;return [+(j>=a),clamp((j-a)/(b*r/1000))]}],
[['Balance',-12,6,-3,'dB'],[(en?'Phase':'Fase'),0,180,60,'°'],(en?'Channel L · Channel R':'Canal L · Canal R'),(en?'R = L with desfase φ and gain 10^(dB/20)':'R = L con desfase φ y ganancia 10^(dB/20)'),(n,a,b)=>[wave(n),wave(n,3,b*Math.PI/180)*gain(a)]],
[[(en?'Index':'Índice'),0,128,64],tone,(en?'History · Selected sample':'Historial · Muestra elegida'),(en?'x[n − k] · 129 stored pairs, k = index':'x[n − k] · 129 pares almacenados, k = índice'),(n,a,b)=>[wave(n,b,.6),n===128-a?wave(n,b,.6):0]],
[[(en?'Phase':'Fase'),0,7,4],[(en?'Cycles':'Ciclos'),1,20,12],(en?'Base · Phase interpolated':'Base · Fase interpolada'),(en?'Ideal sine example: xₚ[n] = x(n + p/8)':'Ejemplo senoidal ideal: xₚ[n] = x(n + p/8)'),(n,a,b)=>[wave(n,b),wave(n+a/8,b)]],
[[(en?'Width':'Ancho'),1,2,2,'×128 bits'],tone,(en?'Signal · Vector start':'Señal · Inicio de vector'),(en?'SIMD example: 2 doubles per 128 bits. Amplitude is unchanged.':'Ejemplo SIMD: 2 doubles por cada 128 bits. No cambia la amplitud.'),(n,a,b)=>[wave(n,b),n%(2*a)===0?1:0]],
[[(en?'Delay':'Retardo'),0,96,64,'frames'],tone,(en?'Input · Base path':'Entrada · Rama base'),(en?'y[n] = x[n − D] · Actual D = 64 before FIR':'y[n] = x[n − D] · D real = 64 antes del FIR'),(n,a,b)=>[wave(n,b),wave(n-a,b)]],
[['Drive',-12,18,6,'dB',.5],level,(en?'Input · Amplified':'Entrada · Amplificada'),'y = x × 10^(Drive/20)',(n,a,b)=>{let x=wave(n)*gain(b);return [x,x*gain(a)]}],
[threshold,level,(en?'Input · Hard clipping':'Entrada · Recorte duro'),(en?'y = sign(x) × min(|x|, 10^(T/20))':'y = signo(x) × mín(|x|, 10^(T/20))'),(n,a,b)=>{let x=wave(n)*gain(b);return [x,bend(x,a,0)]}],
[['Knee',0,12,6,'dB',.5],threshold,(en?'Identity · Transfer curve':'Identidad · Curva de transferencia'),(en?'Inside the knee: y = x × 10^(−(d + K/2)²/(40K)), d = dB(x) − T':'Dentro de la rodilla: y = x × 10^(−(d + K/2)²/(40K)), d = dB(x) − T'),(n,a,b)=>{let x=n/64-1;return [x,bend(x,b,a)]}],
[['Trim',-18,12,-2,'dB',.5],[(en?'Mix':'Mezcla'),0,100,85,'%'],(en?'Dry · Mix':'Seca · Mezcla'),'y = (1 − m)x + m × clip(x, −6 dB) × 10^(Trim/20)',(n,a,b)=>{let x=wave(n);return [x,x+(bend(x,-6,2)*gain(a)-x)*b/100]}],
[['Taps',1,21,7],[(en?'Cycles':'Ciclos'),2,45,19],(en?'Input · Simplified FIR':'Entrada · FIR simplificado'),(en?'Moving average example: y[n] = Σ x[n−k] / N':'Ejemplo de media móvil: y[n] = Σ x[n−k] / N'),(n,a,b)=>{let y=0;for(let j=0;j<a;j++)y+=wave(n-j,b);return [wave(n,b),y/a]}],
[[(en?'Cycles':'Ciclos'),1,50,32],[(en?'Phase':'Fase'),0,180,30,'°'],(en?'Initial phase · Weighted sum':'Fase inicial · Suma ponderada'),(en?'Example without FIR: y = Σ x(n + p/Q) / Q · Q = quality':'Ejemplo sin FIR: y = Σ x(n + p/Q) / Q · Q = calidad'),(n,a,b)=>{let f=j=>wave(j,a,b*Math.PI/180),y=0;for(let k=0;k<q;k++)y+=f(n+k/q);return [f(n),y/q]}],
[[(en?'Fade':'Fundido'),1,10,5,'ms'],[(en?'Difference':'Diferencia'),-18,6,-9,'dB'],(en?'Path A · Transition A → B':'Ruta A · Transición A → B'),(en?'y = A(1−w) + Bw · example of 10 ms, B = A × 10^(Δ/20)':'y = A(1−w) + Bw · ejemplo de 10 ms, B = A × 10^(Δ/20)'),(n,a,b)=>{let x=wave(n,6);return [x,x*(1+(gain(b)-1)*clamp(n*10/128/a))]}],
[[(en?'History':'Historial'),0,100,64],['FIR',0,100,64],(en?'Original pulse · Aligned pulse':'Pulso original · Pulso alineado'),(en?'D = history + FIR · 2 frames per point':'D = historial + FIR · 2 cuadros por punto'),(n,a,b)=>[pulse(n),pulse(n-(a+b)/2)]],
[[(en?'Level R':'Nivel R'),-12,6,-2,'dB'],[(en?'Phase':'Fase'),0,180,90,'°'],(en?'Channel L · Linked peak':'Canal L · Pico enlazado'),(en?'p = max(|L|, |R|)':'p = máx(|L|, |R|)'),(n,a,b)=>[wave(n),Math.max(Math.abs(wave(n)),Math.abs(wave(n,3,b*Math.PI/180)*gain(a)))]],
[threshold,level,(en?'Input · Gain applied':'Entrada · Ganancia aplicada'),(en?'Isolated attack: y = x × min(1, threshold / |x|)':'Ataque aislado: y = x × mín(1, umbral / |x|)'),(n,a,b)=>{let x=wave(n)*gain(b);return [x,bend(x,a,0)]}],
[['Release',1,100,15,'dB/s'],[(en?'Reduction':'Reducción'),1,24,9,'dB'],(en?'Unity · Recovered gain':'Unidad · Ganancia recuperada'),(en?'g(t) = min(1, 10^((Release × t − reduction)/20)) · 1 s':'g(t) = mín(1, 10^((Release × t − reducción)/20)) · 1 s'),(n,a,b)=>[1,Math.min(1,gain(a*n/128-b))]],
[threshold,level,(en?'Limited · Internal scale':'Limitada · Escala interna'),(en?'y = limited × 10^((−1 − threshold)/20)':'y = limitada × 10^((−1 − umbral)/20)'),(n,a,b)=>{let x=bend(wave(n)*gain(b),a,0);return [x,x*gain(-1-a)]}],
[[(en?'Phase':'Fase'),0,90,45,'°'],[(en?'Cycles':'Ciclos'),1,7,4],(en?'Joined samples · Grid 8×':'Muestras unidas · Rejilla 8×'),(en?'Ideal sine between 17 samples. The actual detector uses seven FIR filters.':'Seno ideal entre 17 muestras. El detector real usa 7 filtros FIR.'),(n,a,b)=>{let f=j=>wave(j,b,a*Math.PI/180),k=n-n%8;return [f(k)+(f(k+8)-f(k))*((n-k)/8),f(n)]}],
[[(en?'Margin':'Margen'),0,2,.3,'dB',.05],level,(en?'Peak · Corrected peak':'Pico · Pico corregido'),(en?'Instant correction = min(0, −1 − margin − dB(peak))':'Corrección instantánea = mín(0, −1 − margen − dB(pico))'),(n,a,b)=>{let x=Math.abs(wave(n)*gain(b));return [x,Math.min(x,gain(-1-a))]}],
[[(en?'Window':'Ventana'),1,129,129],[(en?'Reduction':'Reducción'),1,12,6,'dB'],(en?'Target gain · Average in dB':'Ganancia objetivo · Promedio en dB'),(en?'g = 10^((Σ dB / N)/20) · example of 384 frames':'g = 10^((Σ dB / N)/20) · ejemplo de 384 cuadros'),(n,a,b)=>{let f=j=>j>=128&&j<240?-b:0,y=0;for(let k=0;k<a;k++)y+=f(3*n-k);return [gain(f(3*n)),gain(y/a)]}],
[ceiling,[(en?'Mix':'Mezcla'),0,100,100,'%'],(en?'Dry · Output':'Seca · Salida'),(en?'y = (1−m)dry + m × protected × 10^((Ceiling+1)/20)':'y = (1−m)seca + m × protegida × 10^((Ceiling+1)/20)'),(n,a,b)=>{let x=wave(n);return [x,x+(bend(x,-1.3,0)*gain(a+1)-x)*b/100]}]
]
function wave(n,b=3,phase=0){return Math.sin(n*Math.PI*b/64+phase)}
function pulse(n){return Math.exp(-(((n-12)/4)**2))}
const saved=demos.map(d=>[d[0][3],d[1][3]])
function showLab(){
const mode=$('character').value, fixed=mode!=='Classic', clear=mode==='Transparent'
const panel=$('lab');panel.hidden=!inside;cv.parentElement.classList.toggle('expanded',inside)
if(!inside)return
let id=i*4+part,d=demos[id],key=id
if(fixed && id===9){
 key='linked'+mode
 const k=clear?1:.65
 d=[['Peak',1,18,9,'dB'],['Trim',-12,0,0,'dB'],en?'Unity · Gain envelope':'Unidad · Envolvente de ganancia',
 (en?'Isolated peak':'Pico aislado')+' · g = 10^((Trim − '+k+' × R)/20)',
 (n,a,b,fs)=>{const w=Math.round(49*fs/48000),R=a*Math.max(0,1-Math.abs(n-64)*fs/(48000*w));return [1,gain(b-k*R)]}]
}
if(clear && id===10){
 key='clamp'
 d=[threshold,level,en?'Input · Safety clamp':'Entrada · Tope de seguridad','y = sign(x) × min(|x|, 10^(T/20))',
 (n,a,b)=>{const x=(n/64-1)*gain(b);return [x,bend(x,a,0)]}]
}
if(fixed && id===7){
 key='phase8'
 d=[['Phase',0,7,3],tone,en?'Input · Phase':'Entrada · Fase','x(t) → x(t + p/8)',(n,a,b)=>[wave(n,b),wave(n+a/8,b)]]
}
let values=saved[key]??=[d[0][3],d[1][3]]
$('station').textContent='0'+(i+1)+' / '+info[i][0]
$('tabs').replaceChildren(...parts[i].map(([name],j)=>{
let b=document.createElement('button');b.textContent=name;b.onclick=()=>visit(j);b.className=j===part?'on':'';b.setAttribute('aria-pressed',j===part);return b}))
$('formula').textContent=d[3]
$('restore').onclick=()=>{saved[key]=[d[0][3],d[1][3]];showLab()}
$('sliders').replaceChildren(...[0,1].map(j=>{
const [name,min,max,,unit='',step=1]=d[j],label=document.createElement('label'),slider=document.createElement('input'),out=document.createElement('output')
slider.type='range';Object.assign(slider,{min,max,step,value:values[j]});slider.setAttribute('aria-label',name)
label.append(name,slider,out)
function sync(){values[j]=Number(slider.value);out.textContent=values[j]+' '+unit}
slider.oninput=()=>{sync();plot()};sync();return label}))
function plot(){
const points=Array.from({length:129},(_,n)=>d[4](n,...values,+$('rate').value)),max=Math.max(1,...points.flat().map(Math.abs))
const axis=fixed&&id===9?'−1.33 → +1.33 ms':({2:(en?'0 → 256 frames':'0 → 256 cuadros'),10:'x: −1 → +1',14:'0 → 10 ms',15:(en?'0 → 256 frames':'0 → 256 cuadros'),18:'0 → 1 s',20:(en?'0 → 16 frames':'0 → 16 cuadros'),22:(en?'0 → 384 frames':'0 → 384 cuadros')})[id]||(en?'0 → 128 samples':'0 → 128 muestras')
const [a,b]=d[2].split(' · '),scope=$('scope')
$('legend').innerHTML='<span style="color:#a1b4c6">┄ '+a+'</span> &nbsp; <span class="accent">━ '+b+(en?'</span><div style="color:#92a9ba;font-size:10px;margin-top:4px">Illustrative model · ':'</span><div style="color:#92a9ba;font-size:10px;margin-top:4px">Modelo didáctico · ')+axis+'</div>'
scope.setAttribute('aria-label',d[2])
scope.innerHTML='<path stroke="#203441" d="M32 9H396M32 56H396M32 103H396M32 9V103M123 9V103M214 9V103M305 9V103M396 9V103"/>'+
'<g fill="#9fb4be" font-size="10"><text x="1" y="12">'+max.toFixed(1)+'</text><text x="1" y="59">0</text><text x="1" y="106">−'+max.toFixed(1)+'</text></g>'+
[1,0].map(j=>'<polyline fill="none" stroke="'+(j?colors[i]:'#a1b4c6')+'" stroke-width="'+(j?2:1.5)+'" stroke-dasharray="'+(j?'none':'4 4')+'" points="'+points.map((p,n)=>(32+364*n/128)+','+(56-p[j]*47/max)).join(' ')+'"/>').join('')
}
plot()
}

resize();update();draw();requestAnimationFrame(frame)

const fullscreen=document.getElementById('fullscreen')
fullscreen.hidden=!document.fullscreenEnabled
fullscreen.onclick=async()=>{
 try {
  if(document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
 } catch { fullscreen.hidden=true }
}
document.addEventListener('fullscreenchange',()=>fullscreen.setAttribute('aria-pressed',!!document.fullscreenElement))
