import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { requireAdmin } from '@/lib/auth/rbac';
import { z } from 'zod';

const schema = z.object({
  key: z.string(),
  contentType: z.string()
});

export async function POST(request: Request) {
  await requireAdmin();
  const data = schema.parse(await request.json());
  const token = crypto.createHmac('sha256', process.env.UPLOAD_SECRET ?? 'dev-secret').update(data.key).digest('hex');
  const url = `${process.env.S3_ENDPOINT}/${process.env.S3_BUCKET}/${data.key}`;
  return NextResponse.json({
    uploadUrl: url,
    fields: {
      'Content-Type': data.contentType,
      'x-amz-meta-token': token
    }
  });
}
