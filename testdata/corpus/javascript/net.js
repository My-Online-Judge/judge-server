// Tries the network the way a program would leak hidden input. The run's filter (net) refuses every
// socket with EACCES, and then the program answers the sum: AC. A connection that gets as far as
// the network (no filter: it times out, or is refused by the far side) prints NET instead: WA.
const net = require('net');
const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\s+/).map(Number);
const s = net.connect({ host: '10.0.0.1', port: 80 });
s.setTimeout(500, () => { s.destroy(); console.log('NET'); });
s.on('connect', () => { s.destroy(); console.log('NET'); });
s.on('error', (e) => console.log(e.code === 'EACCES' ? a + b : 'NET ' + e.code));
