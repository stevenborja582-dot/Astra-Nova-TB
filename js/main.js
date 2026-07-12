(function () {
  const planetGrid = document.getElementById('planetGrid');
  planetGrid.innerHTML = PLANETS.map(
    (p) => `
    <div class="planet-card">
      <div class="planet-orb" style="background:${p.color}"></div>
      <h3>${p.name}</h3>
      <p>${p.fact}</p>
      <div class="planet-stats">Distancia al Sol: ${p.distance} · Diámetro: ${p.diameter} · Lunas: ${p.moons}</div>
    </div>`
  ).join('');

  const timeline = document.getElementById('timeline');
  timeline.innerHTML = TIMELINE.map(
    (t) => `
    <div class="timeline-item">
      <div class="year">${t.year}</div>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
    </div>`
  ).join('');

  const factsGrid = document.getElementById('factsGrid');
  factsGrid.innerHTML = FACTS.map(
    (f) => `
    <div class="fact-card">
      <div class="icon">${f.icon}</div>
      <h3>${f.title}</h3>
      <p>${f.text}</p>
    </div>`
  ).join('');

  const glossary = document.getElementById('glossary');
  glossary.innerHTML = `<dl style="display:contents">${GLOSSARY.map(
    (g) => `
    <div class="glossary-item">
      <dt>${g.term}</dt>
      <dd>${g.def}</dd>
    </div>`
  ).join('')}</dl>`;

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => navLinks.classList.remove('open'))
  );
})();
