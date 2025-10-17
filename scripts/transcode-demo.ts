import path from 'path';
import fs from 'fs/promises';
import { transcodeToHls } from '@/lib/ffmpeg/transcode';

async function main() {
  const input = path.resolve('public/videos/demo.mp4');
  const outputDir = path.resolve('.tmp/hls-demo');
  await fs.mkdir(outputDir, { recursive: true });
  await transcodeToHls({ inputPath: input, outputDir });
  console.log('Transcodage de démonstration terminé');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
