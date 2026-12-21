---
title: Phases
year: "2026"
residency: Sadi Residency
order: 0
cover: images/Artwork 3.webp
coverAlt: Interactive Interview installation
layout: base.njk
templateEngineOverride: njk
pieces:
  - { name: "Blue Awarjan weaving", slug: lunar, view: "Artwork 1.webp", thumbnail: Artwork1-a.webp }
  - { name: "Interactive Interview", slug: interactive-interview, view: "Artwork 3.webp", thumbnail: dial.svg }
  - { name: "Multicoloured Shajarah weaving", slug: cycles, view: "Artwork 2.webp", thumbnail: Artwork2-a.webp }
---
<style>
.phases h2{font-size:1rem;font-weight:400;margin:3rem 0 1rem}
.phase-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(6px,1vw,16px);align-items:center}
.phase-grid img{width:100%;height:auto;display:block}
.phase-pieces{align-items:start}
.phase-pieces a{position:relative}
.phase-label{display:block;text-align:center;position:absolute;bottom:100%;width:100%;padding-bottom:1rem}
.phase-pieces .phase-thumb{margin:0}
.phase-photo{cursor:zoom-in}
.phase-photo img{aspect-ratio:2048/1365}
#phase-view{border:0;background:#111;color:white;padding:0;max-width:100vw;max-height:100dvh}
#phase-view::backdrop{background:rgba(0,0,0,.93)}
#phase-view img{display:block;max-width:100%;max-height:86dvh;object-fit:contain}
#phase-view button{display:block;margin-left:auto;min-height:44px;padding:0 16px;color:white;background:none;border:0;font:inherit;cursor:pointer}
@media(min-width:651px) and (max-width:1200px){.phases h2 small{display:block;margin:4px 0 0}.phase-label{padding-bottom:1rem}}

.phases h2 small{display:inline-block;font-size:.875rem;color:#666;margin-left:.65rem}
.phase-thumb{display:block;position:relative;margin-bottom:.65rem}
.phase-thumb::after{content:"";position:absolute;inset:0;background:black;opacity:0;transition:opacity .25s ease}
.phase-grid a:focus-visible .phase-thumb::after{opacity:.8}
@media(hover:hover){.phase-grid a:hover .phase-thumb::after{opacity:.8}}
@media(prefers-reduced-motion:reduce){.phase-thumb::after{transition:none}}
@media(max-width:650px){
 main:has(.phases){margin-top:24px}
 .phases .back{display:inline-flex;align-items:center;min-height:44px}
 .phases .project-intro{display:block;margin:12px 0 24px}
 .phases h1{margin-bottom:8px}
 .phases .meta{margin:8px 0;font-size:14px;line-height:1.5}
 .phases .prose{margin-top:20px;line-height:1.6}
 .phases h2{margin:32px 0 14px}
 .phases h2 small{display:block;margin:4px 0 0}
 .phase-grid{grid-template-columns:1fr;gap:10px}
 .phase-pieces{gap:22px}
 .phase-label{position:static;padding-bottom:10px}
 .phase-opening{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
}
</style>
<article class="project-page phases">
<a class="back" href="{{ '/' | url }}">← Selected Works</a>
<div class="project-intro">
  <div>
    <h1>{{ title }}</h1>
    <p class="meta">Mixed Media Installation</p>
    <p class="meta"><em>Logic Of The Loom, SADI 2026.</em><br>Group exhibition, Yousif Alzayed, Rua AlAwadhi, Qutaiba Buyabes, Amani Taleb, Shoug Alshaya.</p>
  </div>
  <div class="prose">
    <p><em>Phases, 2026,</em> is a mixed media installation that shares the process of weaving from the perspective of the artist, alongside that of Mutaira, a master Sadu weaver. The installation features an interactive video work and two woven pieces that reflect the artist’s ambition to learn the craft of Sadu.</p>
    <p class="meta">Wool, Wood, Custom Electronics (Rotary phone, Raspberry Pi, Amplifier, Projector)<br>
    200 × 35 cm, 200 × 35 cm. 50 × 50 × 100 cm</p>
  </div>
</div>
<div class="phase-grid">
{% for piece in pieces %}
  {% set photo = (page.url + 'images/' + piece.view) | url %}
  <a class="phase-photo" href="{{ photo }}"><img src="{{ photo }}" alt="{{ piece.name }}" {% if not loop.first %}loading="lazy"{% endif %}></a>
{% endfor %}
</div>
<h2>Individual Pieces <small>Click to view close ups</small></h2>
<div class="phase-grid phase-pieces">
{% for piece in pieces %}
  <a aria-label="{{ piece.name | escape }}" href="{{ (page.url + piece.slug + '/') | url }}">{% if piece.slug == 'interactive-interview' %}<span class="phase-label">{{ piece.name }}</span>{% endif %}<span class="phase-thumb"><img src="{{ (page.url + 'images/' + piece.thumbnail) | url }}" alt="" loading="lazy"></span></a>
{% endfor %}
</div>
<h2>Exhibition Opening</h2>
<div class="phase-grid phase-opening">
{% for n in [2,1,3,4,5,6] %}
  {% set photo = (page.url + 'images/Opening-' + n + '.webp') | url %}
  <a class="phase-photo" href="{{ photo }}"><img src="{{ photo }}" alt="Exhibition opening {{ n }}" loading="lazy"></a>
{% endfor %}
</div>
<dialog id="phase-view" aria-label="Enlarged photograph"><button type="button">Close ×</button><img alt=""></dialog>
<script>
const viewer=document.getElementById('phase-view')
if(viewer.showModal){
 document.querySelectorAll('.phase-photo').forEach(link=>link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  const photo=viewer.querySelector('img')
  photo.src=link.href
  photo.alt=link.querySelector('img').alt
  viewer.showModal()
 })
 viewer.onclick=e=>{if(e.target.tagName!=='IMG')viewer.close()}
}
</script>
</article>
