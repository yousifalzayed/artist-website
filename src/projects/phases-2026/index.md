---
title: Phases
year: "2026"
residency: Sadi Residency
order: 0
cover: images/Artwork 3.JPG
coverAlt: Interactive Interview installation
layout: base.njk
templateEngineOverride: njk
pieces:
  - { name: "Lunar (Awarjan)", slug: lunar, view: "Artwork 1.JPG", thumbnail: Artwork1-a.JPG }
  - { name: "Interactive Interview", slug: interactive-interview, view: "Artwork 3.JPG", thumbnail: dial.svg }
  - { name: "Cycles (Shajara)", slug: cycles, view: "Artwork 2.JPG", thumbnail: Artwork2-a.JPG }
---
<style>
.phases h2{font-size:1rem;font-weight:400;margin:3rem 0 1rem}
.phase-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(6px,1vw,16px);align-items:center}
.phase-grid img{width:100%;height:auto;display:block}
.phase-pieces{align-items:start}
.phases h2 small{display:inline-block;font-size:.875rem;color:#666;margin-left:.65rem}
.phase-thumb{display:block;position:relative;margin-bottom:.65rem}
.phase-thumb::after{content:"";position:absolute;inset:0;background:black;opacity:0;transition:opacity .25s ease}
.phase-grid a:focus-visible .phase-thumb::after{opacity:.8}
@media(hover:hover){.phase-grid a:hover .phase-thumb::after{opacity:.8}}
@media(prefers-reduced-motion:reduce){.phase-thumb::after{transition:none}}
@media(max-width:650px){.phase-pieces{grid-template-columns:1fr;gap:24px}}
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
  </div>
</div>
<div class="phase-grid">
{% for piece in pieces %}
  <img src="{{ (page.url + 'images/' + piece.view) | url }}" alt="{{ piece.name }}" loading="lazy">
{% endfor %}
</div>
<h2>Individual Pieces <small>Click to view close ups</small></h2>
<div class="phase-grid phase-pieces">
{% for piece in pieces %}
  <a aria-label="{{ piece.name | escape }}" href="{{ (page.url + piece.slug + '/') | url }}"><span class="phase-thumb"><img src="{{ (page.url + 'images/' + piece.thumbnail) | url }}" alt="" loading="lazy"></span>{% if piece.slug == 'interactive-interview' %}{{ piece.name }}{% endif %}</a>
{% endfor %}
</div>
<h2>Exhibition Opening</h2>
<div class="phase-grid">
{% for n in [2,1,3,4,5,6] %}
  <img src="{{ (page.url + 'images/Opening-' + n + '.JPG') | url }}" alt="Exhibition opening {{ n }}" loading="lazy">
{% endfor %}
</div>
</article>
