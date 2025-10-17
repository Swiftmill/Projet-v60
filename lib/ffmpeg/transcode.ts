import { execa } from 'execa';
import path from 'path';

interface TranscodeOptions {
  inputPath: string;
  outputDir: string;
  qualities?: number[];
}

export async function transcodeToHls({ inputPath, outputDir, qualities = [240, 480, 720, 1080] }: TranscodeOptions) {
  const outputs = await Promise.all(
    qualities.map(async (height) => {
      const bitrate = height * 1000;
      const outputPath = path.join(outputDir, `hls_${height}p.m3u8`);
      await execa('ffmpeg', [
        '-y',
        '-i',
        inputPath,
        '-vf',
        `scale=-2:${height}`,
        '-c:a',
        'aac',
        '-c:v',
        'h264',
        '-preset',
        'veryfast',
        '-b:v',
        `${bitrate}k`,
        '-hls_time',
        '6',
        '-hls_playlist_type',
        'vod',
        '-hls_segment_filename',
        path.join(outputDir, `${height}p_%03d.ts`),
        outputPath
      ]);
      return { height, outputPath };
    })
  );

  return outputs;
}
