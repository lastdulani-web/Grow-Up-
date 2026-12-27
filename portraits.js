// Grow Up! family portraits — scene concepts by Last Dulani, artwork supplied by Last Dulani.
'use strict';
const PORTRAITS = [
  { title: 'The Sunday Best', cat: 'Formal family portrait', charm: 'A picture-perfect family with one tiny rebel.' },
  { title: 'The Great Family Picnic', cat: 'Outdoor family gathering', charm: 'Nobody notices the little food thief.' },
  { title: 'Holiday Mode!', cat: 'Family vacation', charm: 'Sekuru is having the time of his life.' },
  { title: 'The School Run', cat: 'Morning family chaos', charm: 'Everyone is late, but somebody still wants a photograph.' },
  { title: 'PHOTOBOMB!', cat: 'The ruined family picture', charm: 'Sekuru is the biggest child in the family.' },
  { title: 'The Family Road Trip', cat: 'On the road', charm: 'Nobody agrees on the destination.' },
  { title: 'SEKURU IS SHOUTING!', cat: 'Family drama', charm: 'Everyone has heard this lecture before.' },
  { title: "Gogo's Kitchen", cat: 'Family cooking', charm: 'Gogo knows exactly what he is doing.' },
  { title: 'Dance Around the Fire', cat: 'Family celebration', charm: 'The elders steal the show.' },
  { title: 'The Birthday Cake Disaster', cat: 'Family birthday', charm: 'The cake did not survive the candles.' },
  { title: 'The Wedding Guests', cat: 'Family wedding', charm: 'There is always that one uncle.' },
  { title: 'The Family Braai', cat: 'Weekend gathering', charm: 'The Braai Boss might have burnt the meat.' },
  { title: 'The Graduation', cat: 'Proud family moment', charm: 'One graduate, twenty proud relatives.' },
  { title: 'The Rainy Day Rescue', cat: 'Unexpected family adventure', charm: 'Nobody stayed dry.' },
  { title: 'The Family Selfie', cat: 'Modern family moment', charm: 'Terrible framing, wonderful memory.' },
  { title: "Gogo's Garden", cat: 'Gardening together', charm: 'Sekuru supervises more than he works.' },
  { title: 'The Football Final', cat: 'Family sports day', charm: 'Nobody knows whether his team actually scored.' },
  { title: 'The Christmas Gathering', cat: 'Festive family celebration', charm: 'The box wins Christmas.' },
  { title: 'The Family Reunion', cat: 'Generations together', charm: 'The photographer counted too early.' },
  { title: 'The Legendary Family Nap', cat: 'Peaceful Sunday afternoon', charm: 'The only one with energy is the most dangerous one.' }
];

// Portrait art: one picture per scene, shown with the face the player grew that level.
const artSrc = i => `assets/portraits/p${String(i + 1).padStart(2, '0')}.webp`;
const ART = {};
const loadArt = i => ART[i] || (ART[i] = new Promise(r => { const im = new Image(); im.onload = () => r(im); im.onerror = () => { delete ART[i]; r(null); }; im.src = artSrc(i); }));

// Draws the finished portrait (picture, star's face and caption) as one image that can be saved to Photos.
async function drawPortrait(i, face, starName, faces) {
  const W = 836, H = 896, B = 176, c = document.createElement('canvas'); c.width = W; c.height = H + B;
  const g = c.getContext('2d'), art = await loadArt(i);
  g.fillStyle = '#1c0b38'; g.fillRect(0, 0, W, H + B);
  if (art) g.drawImage(art, 0, 0, W, H);
  g.fillStyle = '#ffd23f'; g.fillRect(0, H, W, 7);
  const cx = 98, cy = H + 90, r = 72, im = faces[face], circle = (rad, col) => { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, rad, 0, 6.283); g.fill(); };
  circle(r, '#ffd23f'); circle(r - 7, '#fff3d6');
  if (im && im.width) { g.save(); g.beginPath(); g.arc(cx, cy, r - 7, 0, 6.283); g.clip(); g.drawImage(im, cx - r + 7, cy - r + 7, (r - 7) * 2, (r - 7) * 2); g.restore(); }
  const text = (t, y, size, col, weight) => { do { g.font = `${weight} ${size}px Fredoka, sans-serif`; size--; } while (g.measureText(t).width > W - 214 && size > 18); g.fillStyle = col; g.fillText(t, 190, y); };
  g.textAlign = 'left';
  text(PORTRAITS[i].title, H + 70, 42, '#ffd23f', 700);
  text(`★ Starring: ${starName}`, H + 112, 28, '#ffffff', 600);
  text("Grow Up! · A ladn's Original", H + 149, 22, '#d9c9ff', 500);
  return c.toDataURL('image/jpeg', .9);
}
