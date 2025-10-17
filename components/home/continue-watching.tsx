import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { ContinueWatchingItem } from '@/lib/api/types';

interface Props {
  items: ContinueWatchingItem[];
}

export function ContinueWatchingSection({ items }: Props) {
  if (!items.length) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Continuer la lecture</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link key={item.id} href={item.href} className="rounded-lg border border-muted/40 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-xs text-foreground/60">{item.context}</p>
              </div>
              <span className="text-xs text-foreground/60">{Math.round(item.progress * 100)}%</span>
            </div>
            <Progress className="mt-3" value={item.progress * 100} />
          </Link>
        ))}
      </div>
    </section>
  );
}
