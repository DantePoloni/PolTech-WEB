import { buscarEnFullh4rd } from './lib/scrapers/Fullh4rd.js';
import { buscarEnMaximus } from './lib/scrapers/Maximus.js';

async function test() {
  console.log("Buscando SSD en Maximus...");
  const resMax = await buscarEnMaximus("ssd");
  console.log(resMax.slice(0, 2));

  console.log("Buscando SSD en FullH4rd...");
  const resFull = await buscarEnFullh4rd("ssd");
  console.log(resFull.slice(0, 2));
}

test();