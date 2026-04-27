// Build = validate. This is a static site; no compilation needed.
// Just confirms everything is in place before you deploy.

const fs = require('fs');
const path = require('path');

const required = ['index.html', 'styles.css', 'script.js'];
const photoDir = path.join(__dirname, 'assets', 'photos');
const audioDir = path.join(__dirname, 'assets', 'audio');

let ok = true;

console.log('\n  🎂  Building Happy Birthday Malavika...\n');

for (const f of required) {
    if (fs.existsSync(path.join(__dirname, f))) {
        console.log(`  ✓ ${f}`);
    } else {
        console.log(`  ✗ MISSING: ${f}`);
        ok = false;
    }
}

const photos = fs.existsSync(photoDir) ? fs.readdirSync(photoDir).filter(f => /\.(jpg|jpeg|png|webp|gif)$/i.test(f)) : [];
const audios = fs.existsSync(audioDir) ? fs.readdirSync(audioDir).filter(f => /\.(mp3|wav|m4a|ogg)$/i.test(f)) : [];

console.log(`  ✓ ${photos.length} photo(s) in assets/photos/`);
console.log(`  ✓ ${audios.length} audio file(s) in assets/audio/`);

if (photos.length === 0) console.log('  ⚠ no photos found — gallery will show placeholders');
if (audios.length === 0) console.log('  ⚠ no audio found — music player will be silent');

const totalBytes = [...photos.map(f => fs.statSync(path.join(photoDir, f)).size),
                    ...audios.map(f => fs.statSync(path.join(audioDir, f)).size)]
    .reduce((a, b) => a + b, 0);
console.log(`  📦 total asset size: ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);

if (totalBytes > 100 * 1024 * 1024) {
    console.log('  ⚠ assets exceed 100MB — GitHub may reject the push');
}

console.log(ok ? '\n  ✅ Ready to deploy.\n' : '\n  ❌ Build failed — fix the errors above.\n');
process.exit(ok ? 0 : 1);
