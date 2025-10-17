import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth/rbac';
import { transcodeToHls } from '@/lib/ffmpeg/transcode';
import { z } from 'zod';
import path from 'path';
import fs from 'fs/promises';

const schema = z.object({ inputPath: z.string(), outputDir: z.string() });

export async function POST(request: Request) {
  await requireAdmin();
  const data = schema.parse(await request.json());
  await fs.mkdir(data.outputDir, { recursive: true });
  const outputs = await transcodeToHls({ inputPath: data.inputPath, outputDir: data.outputDir });
  const manifest = path.join(data.outputDir, 'master.m3u8');
  await fs.writeFile(
    manifest,
    ['#EXTM3U', ...outputs.map((output) => `#EXT-X-STREAM-INF:BANDWIDTH=${output.height * 1200},RESOLUTION=1920x${output.height}\n${path.basename(output.outputPath)}`)].join('\n')
  );
  return NextResponse.json({ manifest });
}
