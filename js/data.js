const PLANETS = [
  { name: 'Mercurio', color: '#b9a89a', distance: '57.9M km', diameter: '4,879 km', moons: 0, fact: 'Un día en Mercurio dura más que su año.' },
  { name: 'Venus', color: '#e8c67a', distance: '108.2M km', diameter: '12,104 km', moons: 0, fact: 'El planeta más caliente del sistema solar.' },
  { name: 'Tierra', color: '#4d8fdd', distance: '149.6M km', diameter: '12,742 km', moons: 1, fact: 'El único planeta conocido con vida.' },
  { name: 'Marte', color: '#c1502e', distance: '227.9M km', diameter: '6,779 km', moons: 2, fact: 'Tiene el volcán más grande del sistema solar: el Monte Olimpo.' },
  { name: 'Júpiter', color: '#d9b38c', distance: '778.5M km', diameter: '139,820 km', moons: 95, fact: 'Su Gran Mancha Roja es una tormenta más grande que la Tierra.' },
  { name: 'Saturno', color: '#e3d19c', distance: '1.43B km', diameter: '116,460 km', moons: 146, fact: 'Sus anillos están hechos principalmente de hielo y roca.' },
  { name: 'Urano', color: '#9fd8db', distance: '2.87B km', diameter: '50,724 km', moons: 27, fact: 'Gira prácticamente de lado sobre su eje.' },
  { name: 'Neptuno', color: '#4a6fdc', distance: '4.5B km', diameter: '49,244 km', moons: 14, fact: 'Tiene los vientos más fuertes del sistema solar.' },
];

const TIMELINE = [
  { year: '1957', title: 'Sputnik 1', desc: 'La URSS lanza el primer satélite artificial, iniciando la era espacial.' },
  { year: '1961', title: 'Yuri Gagarin', desc: 'Primer ser humano en orbitar la Tierra a bordo del Vostok 1.' },
  { year: '1969', title: 'Apolo 11', desc: 'Neil Armstrong y Buzz Aldrin se convierten en los primeros humanos en pisar la Luna.' },
  { year: '1990', title: 'Telescopio Hubble', desc: 'Puesto en órbita, revoluciona nuestra visión del universo profundo.' },
  { year: '2012', title: 'Curiosity en Marte', desc: 'El rover de la NASA aterriza en Marte para estudiar su habitabilidad pasada.' },
  { year: '2021', title: 'Telescopio James Webb', desc: 'Lanzado para observar el universo en infrarrojo con un detalle sin precedentes.' },
];

const FACTS = [
  { icon: '🌌', title: 'La Vía Láctea', text: 'Contiene entre 100,000 y 400,000 millones de estrellas.' },
  { icon: '⭐', title: 'Estrellas de neutrones', text: 'Una cucharadita de su materia pesaría miles de millones de toneladas.' },
  { icon: '🕳️', title: 'Agujeros negros', text: 'Ni la luz puede escapar de su horizonte de sucesos.' },
  { icon: '☄️', title: 'Año luz', text: 'Es la distancia que recorre la luz en un año: casi 9.46 billones de km.' },
  { icon: '🪐', title: 'Exoplanetas', text: 'Se han confirmado más de 5,500 planetas fuera de nuestro sistema solar.' },
  { icon: '🌠', title: 'Universo en expansión', text: 'Las galaxias se alejan entre sí cada vez más rápido.' },
];

const GLOSSARY = [
  { term: 'Nebulosa', def: 'Nube de gas y polvo interestelar donde pueden nacer nuevas estrellas.' },
  { term: 'Galaxia', def: 'Sistema masivo de estrellas, gas, polvo y materia oscura unido por gravedad.' },
  { term: 'Supernova', def: 'Explosión estelar que marca el final de la vida de una estrella masiva.' },
  { term: 'Órbita', def: 'Trayectoria curva que sigue un objeto alrededor de otro debido a la gravedad.' },
  { term: 'Materia oscura', def: 'Materia invisible que no emite luz pero cuya gravedad afecta a las galaxias.' },
  { term: 'Exoplaneta', def: 'Planeta que orbita una estrella distinta al Sol.' },
];
