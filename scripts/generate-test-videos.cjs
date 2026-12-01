const { spawnSync } = require('node:child_process');
const { mkdirSync } = require('node:fs');
const path = require('node:path');

const samples = path.join(__dirname, '..', 'Samples');
mkdirSync(samples, { recursive: true });

for (const [name, filter] of [
  ['01-Testbild', 'testsrc2'],
  ['02-Farbbalken', 'smptebars'],
]) {
  const result = spawnSync(process.env.DEMOSIM_FFMPEG || 'ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-nostdin', '-y',
    '-f', 'lavfi', '-i', `${filter}=size=640x360:rate=30`, '-t', '30',
    '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
    path.join(samples, `${name}.mp4`),
  ], { stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`FFmpeg failed while generating ${name}.`);
}
