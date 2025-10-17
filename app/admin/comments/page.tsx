import { requireAdmin } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export default async function AdminCommentsPage() {
  await requireAdmin();
  const comments = await prisma.comment.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50,
    include: { user: true, media: true, episode: true }
  });

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <h1 className="text-3xl font-semibold">Commentaires</h1>
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="rounded-lg border border-white/10 p-4">
            <div className="flex items-center justify-between text-xs text-foreground/60">
              <span>{comment.user.email}</span>
              <span>{comment.createdAt.toISOString().slice(0, 16).replace('T', ' ')}</span>
            </div>
            <p className="mt-3 text-sm text-foreground/80">{comment.body}</p>
            <p className="mt-2 text-xs text-foreground/60">
              Cible : {comment.media?.title ?? comment.episode?.title ?? '—'}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
