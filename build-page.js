// Builds the page from the files in content/. To change what the site says, edit those files, not this one.
{
// A missing place on the page is skipped, so it cannot take a whole section down
const at = s => document.querySelector(s) ?? document.createElement('i');
const seen = list => list.filter(x => !x.hide);
const words = ['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const word = n => words[n] ?? String(n);
const articles = n => `${word(n)} journal article${n === 1 ? '' : 's'}`;
const quote = s => String(s).replace(/"/g, '&quot;');

// If one content file has a typing slip, only its own section is affected.
const build = (name, id, fn) => {
  try { if (fn() === false) drop(id); }
  catch (e) { console.error(`content/${name}.js has a problem:`, e); drop(id); }
};
// Takes an empty section off the page, with its menu link.
const drop = id => { if (!id) return; at('#' + id).setAttribute('hidden', ''); at(`nav a[href="#${id}"]`).setAttribute('hidden', ''); };

// Photos
const link = (p, cls, inner = '') => `<a class="${cls}" href="img/${p.file}" data-cap="${quote(p.caption)}">${inner}<img src="img/${p.file}"${
  p.size ? ` width="${p.size[0]}" height="${p.size[1]}"` : ' data-measure'} loading="lazy" alt="${quote(p.alt ?? p.caption)}"></a>`;
const figure = p => `<figure style="--r:${p.size ? (p.size[0] / p.size[1]).toFixed(3) : 1.333}">${link(p, 'pic')}<figcaption>${p.caption}</figcaption></figure>`;
const row = list => list?.length ? `<div class="shots">${list.map(figure).join('')}</div>` : '';
const rows = x => row(x.photos) + row(x.secondRow);
const table = o => Object.entries(o ?? {}).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
const toggle = (label, o) => o ? `<details><summary>${label}</summary><dl>${table(o)}</dl></details>` : '';

// Publications, and every count that comes from them
let fill = s => s.replace('{energy articles}', '').replace('{papers} published', 'Published work').replace(/, \{citations\}.*\{h-index\}/, '');
build('publications', '', () => {
  const is = (p, t) => String(p.type).trim().toLowerCase() === t;
  const shown = seen(publications);
  const papers = shown.filter(p => !is(p, 'manuscript'));
  const journals = papers.filter(p => is(p, 'journal'));
  const inTopic = (list, t) => list.filter(p => p.topic === t);
  // A paper whose topic is misspelt still shows, in a last group.
  const known = topics.map(t => t.topic);
  const stray = shown.filter(p => !known.includes(p.topic));
  // The DOI is read from the paper's link
  const doi = link => { const d = /doi\.org\/(10\..+)$/.exec(link ?? ''); return d ? ` <a class="doi" href="${link}">DOI ${d[1]}</a>` : ''; };
  const paper = p => `<article class="pub"><h3>${p.link ? `<a href="${p.link}">${p.title}</a>` : p.title}</h3>
   <p>${p.authors.replace('Kamil Ahmad', '<b>Kamil Ahmad</b>')}</p><p class="soft">${p.venue}, ${p.year}${doi(p.link)}</p></article>`;
  const group = (id, title, text, list) => list.length ? `<div class="group" id="${id}">
  <div><h3>${title}</h3><p class="soft">${text}</p></div>
  <div>${list.map(paper).join('')}</div>
 </div>` : '';
  at('#papers').innerHTML = topics.map(t => group(t.topic, t.title,
    t.text.replace('{journal articles}', articles(inTopic(journals, t.topic).length)), inTopic(shown, t.topic))).join('')
    + group('other', 'Other work', '', stray);

  const n = papers.length, j = journals.length;
  const split = !j ? '' : j === n ? (n === 1 ? ', in a journal' : ', all in journals') : `, ${word(j)} in journals`;
  const big = (v, label) => `<p><span class="big">${v}</span>${label}</p>`;
  at('.tally').innerHTML = big(n, `paper${n === 1 ? '' : 's'}${split}`) + big(scholar.citations, 'citations') + big(scholar.hIndex, 'h-index');
  at('#checked').textContent = `, ${scholar.checked}`;
  const energy = inTopic(journals, 'energy').length;
  const line = energy ? ` I am a co-author of <a href="#energy">${articles(energy)}</a> from this group.` : '';
  fill = s => s.replace('{energy articles}', line).replace('{papers}', n).replace('{citations}', scholar.citations).replace('{h-index}', scholar.hIndex);
});

build('about', '', () => {
  at('.me').innerHTML = about.map(p => `<p>${fill(p)}</p>`).join('');
  at('#card dl').innerHTML = fill(table(summary));
});

build('education', '', () => {
  at('.edu').innerHTML = seen(education).map(e => `<li><div><h3>${e.degree}</h3><p class="soft">${e.place}</p></div>${
    e.score ? `<p class="big">${e.score}<small>${e.scale ?? ''}</small></p>` : ''}${
    e.note || e.courses ? `
    <div class="more">${e.note ? `<p>${e.note}</p>` : ''}${toggle('Relevant courses', e.courses)}</div>` : ''}</li>`).join('');
});

build('experience', 'experience', () => {
  const list = seen(experience);
  at('#experience .list').innerHTML = list.map(x => `<article class="job"><p class="when">${x.when}</p>
  <div class="wide"><h3>${x.title}</h3>${x.where ? `<p class="soft">${x.where}</p>` : ''}
  <p>${fill(x.text)}</p>${x.scores ? `<dl class="score">${table(x.scores)}</dl>` : ''}${
  x.certificate ? link(x.certificate, 'pic proof').replace('</a>', `<span>${x.certificate.caption}</span></a>`) : ''}</div></article>`).join('');
  return list.length > 0;
});

build('projects', 'projects', () => {
  const list = seen(projects), large = list.filter(p => p.photos?.length), small = list.filter(p => !p.photos?.length);
  at('#projects .list').innerHTML = large.map(p => `<div class="lead">
  <div><h3 class="big">${p.title}</h3><p class="when">${p.when}</p></div>
  <p>${p.text}</p>
 </div>${rows(p)}`).join('') + (small.length ? `<div class="pair">${small.map(p =>
    `<div><h3 class="big">${p.title}</h3><p class="when">${p.when}</p><p>${p.text}</p></div>`).join('')}</div>` : '');
  at('.skills').innerHTML = table(skills);
});

build('japan', '', () => {
  const s = japanStory;
  at('#japan .span').textContent = s.when;
  at('#japan .tale').innerHTML = s.text;
  at('#japan .steps').innerHTML = s.steps?.length ? `<h3>${s.stepsTitle}</h3><ol>${s.steps.map(x =>
    `<li><p>${x.when}</p><h4>${x.title}</h4><p>${x.text}</p></li>`).join('')}</ol>` : '';
});

build('japan', 'japan', () => {
  const days = seen(japanDays);
  at('.tabs').innerHTML = days.map(d => `<a href="#${d.id}">${d.tab}</a>`).join('');
  at('.film').innerHTML = days.map(d => `<div class="day" id="${d.id}"><div class="card${d.links ? ' press' : ''}"><p>${d.date}</p><h3>${d.title}</h3><p>${d.text}</p>${
    d.links ? `<p class="outlets">Read in Bengali ${Object.entries(d.links).map(([n, u]) => `<a href="${u}">${n}</a>`).join('')}</p>` : ''}</div>${
    d.cutting ? link(d.cutting, 'pic paper', `<span><b>${d.cutting.name}</b> ${d.cutting.note}</span>`) : ''}${
    (d.photos ?? []).map(p => link(p, 'pic')).join('')}</div>`).join('');

  // The same days as one long page, opened by the button under the certificate
  const trip = days.filter(d => !d.links).flatMap(d => d.photos ?? []);
  at('.tour .count').textContent = `${trip.length} photos`;
  at('#journey .list').innerHTML = days.map(d => `<article><div class="say"><p>${d.date}</p><h3>${d.title}</h3><p>${d.text}</p>${
    d.links ? `<p class="outlets">Read in Bengali ${Object.entries(d.links).map(([n, u]) => `<a href="${u}">${n}</a>`).join('')}</p>` : ''}</div>
  <div class="wall">${[d.cutting, ...(d.photos ?? [])].filter(Boolean).map(figure).join('')}</div></article>`).join('');
  return days.length > 0;
});

build('training', 'training', () => {
  const list = seen(trainings);
  if (document.querySelector('#trainings')) at('#trainings').outerHTML = list.map((t, i) => `<section class="train${t.photo || t.photos?.length ? '' : ' solo'}"${i ? '' : ' id="training"'}>
 <div>
  <h2>${t.title}</h2>
  <p class="soft">${t.when}</p>
  <p>${t.text}</p>
 </div>
 ${row([t.photo, ...(t.photos ?? [])].filter(Boolean))}
 ${toggle('What I covered', t.topics)}
</section>`).join('');
  return list.length > 0;
});

build('leadership', 'leadership', () => {
  const list = seen(activities);
  at('#leadership .list').innerHTML = list.map(a => `<article class="act">
  <div><h3 class="big">${a.title}</h3><p class="soft">${a.role}</p><p>${a.text}</p></div>
  ${a.secondRow ? `<div>${rows(a)}</div>` : rows(a)}
 </article>`).join('');
  return list.length > 0;
});

// Links to other sites open in a new tab, including any added later in content/
document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });

// Photos given without a size take their real shape once they load.
document.querySelectorAll('img[data-measure]').forEach(i => {
  const fit = () => i.naturalWidth && i.closest('figure')?.style.setProperty('--r', i.naturalWidth / i.naturalHeight);
  i.complete ? fit() : i.addEventListener('load', fit);
});
}
