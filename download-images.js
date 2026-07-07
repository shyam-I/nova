const https = require('https');
const fs = require('fs');
const path = require('path');

const images = [
  // Products
  { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop', path: 'public/images/products/audio-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1546435770-a3e426fa99f5?q=80&w=1000&auto=format&fit=crop', path: 'public/images/products/audio-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=1000&auto=format&fit=crop', path: 'public/images/products/phone-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1000&auto=format&fit=crop', path: 'public/images/products/headphone-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1000&auto=format&fit=crop', path: 'public/images/products/shoe-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=1000&auto=format&fit=crop', path: 'public/images/products/furniture-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1000&auto=format&fit=crop', path: 'public/images/products/furniture-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop', path: 'public/images/products/watch-1.jpg' },
  // Categories
  { url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=1000&auto=format&fit=crop', path: 'public/images/categories/tech.jpg' },
  { url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1000&auto=format&fit=crop', path: 'public/images/categories/furniture.jpg' },
  { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop', path: 'public/images/categories/accessories.jpg' },
  { url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop', path: 'public/images/categories/audio.jpg' },
  // Banners
  { url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop', path: 'public/images/banners/hero-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop', path: 'public/images/banners/hero-2.jpg' }
];

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return download(response.headers.location, dest).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

(async () => {
  for (const img of images) {
    console.log(`Downloading ${img.path}...`);
    try {
      await download(img.url, path.join(__dirname, img.path));
    } catch (e) {
      console.error(`Failed to download ${img.path}:`, e);
    }
  }
  console.log('Done downloading images.');
})();
