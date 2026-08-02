export const WORLD_LENGTH = 32000;
export const GATE_LOCK_START_Z = 1800;
export const GATE_LOCK_END_Z = 4200;

export const LANDMARKS = [
  { id: 'gateway', label: 'Gateway Entrance', type: 'arch', asset: 'gateway', x: 0, z: 1800, width: 900, height: 540, color: '#e2e8f0' },
  { id: 'jorno-monument', label: 'Monument of Wisdom', notice: 'ISLAND JORNO AHEAD', type: 'shrine', monumentAsset: 'jornoMonument', monumentSide: -1, isMonument: true, x: 0, z: 5200, width: 620, height: 390, color: '#fbbf24' },
  { id: 'jorno', label: 'Shrine of Wisdom', type: 'shrine', asset: 'jorno', x: -500, z: 7000, width: 780, height: 520, color: '#fbbf24' },
  { id: 'hazhi-monument', label: 'Monument of Order', notice: 'ISLAND HAZHI AHEAD', type: 'pillar', monumentAsset: 'hazhiMonument', monumentSide: 1, isMonument: true, x: 0, z: 9800, width: 620, height: 390, color: '#38bdf8' },
  { id: 'hazhi', label: 'Pillar of Order', type: 'pillar', asset: 'hazhi', x: 480, z: 11800, width: 780, height: 520, color: '#38bdf8' },
  { id: 'nuko-monument', label: 'Monument of Records', notice: 'ISLAND NUKO AHEAD', type: 'eye', monumentAsset: 'nukoMonument', monumentSide: -1, isMonument: true, x: 0, z: 14700, width: 620, height: 390, color: '#a855f7' },
  { id: 'nuko', label: 'Eye of Records', type: 'eye', asset: 'nuko', x: -480, z: 17000, width: 780, height: 520, color: '#a855f7' },
  { id: 'yuppie-monument', label: 'Monument of Colours', notice: 'ISLAND YUPPIE AHEAD', type: 'prism', isMonument: true, x: 0, z: 20600, width: 620, height: 390, color: '#f43f5e' },
  { id: 'yuppie', label: 'Prism of Colors', type: 'prism', asset: 'yuppie', x: 450, z: 23200, width: 780, height: 520, color: '#f43f5e' },
  { id: 'castle', label: 'The Castle', type: 'castle', asset: 'castle', x: 0, z: 28700, width: 650, height: 420, color: '#f59e0b' },
];

export const ASSET_PATHS = {
  boat: '/boat.png',
  sea: '/empty-sea.png',
  gateway: '/gate.png',
  jorno: '/island-jurno.png',
  hazhi: '/island-hazhi.png',
  nuko: '/island-nuko.png',
  yuppie: '/island-yuppie.png',
  rockPlatform: '/rock-platfotrm.png',
  seaRocks: '/sea-rocks.png',
  jornoMonument: '/jurno-monument.png',
  hazhiMonument: '/hazhi-monument.png',
  nukoMonument: '/nuko-monument.png',
  castle: '/castle.png',
  barTower: '/bar-tower.png',
  oliseFig: '/olise-fig.png',
  celestial: '/celestial.png',
  jinwooFig: '/jin-woo-fig.png',
  iceCity: '/ice-city.png',
  wanglinFig: '/wanglin-fig.png',
  hurricane: '/hurricane.png',
  mist: '/mist.png',
  mist2: '/mist2.png',
  cloud: '/cloud.png',
};

export const SIDE_DECORATIONS = [
  { id: 'bar-tower', asset: 'barTower', x: -1180, z: 7600, width: 220, height: 360 },
  { id: 'celestial', asset: 'celestial', x: 1200, z: 9000, width: 240, height: 220 },
  { id: 'olise-fig', asset: 'oliseFig', x: -1480, z: 10800, width: 180, height: 280 },
  { id: 'jinwoo-fig', asset: 'jinwooFig', x: -1680, z: 12600, width: 220, height: 300 },
  { id: 'ice-city', asset: 'iceCity', x: 1500, z: 14600, width: 260, height: 240 },
  { id: 'wanglin-fig', asset: 'wanglinFig', x: -1500, z: 16600, width: 230, height: 260 },
  { id: 'hurricane', asset: 'hurricane', x: 1650, z: 18600, width: 260, height: 180 },
];
