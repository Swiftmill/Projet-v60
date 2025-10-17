import { requireAdmin } from '@/lib/auth/rbac';

const demoJobs = [
  {
    id: 'job_demo_1',
    status: 'completed',
    label: 'Transcodage film démo',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'job_demo_2',
    status: 'queued',
    label: 'Génération sous-titres',
    updatedAt: new Date().toISOString()
  }
];

export default async function AdminJobsPage() {
  await requireAdmin();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <h1 className="text-3xl font-semibold">Transcodage & jobs</h1>
      <div className="space-y-3">
        {demoJobs.map((job) => (
          <div key={job.id} className="rounded-lg border border-white/10 p-4">
            <p className="font-medium">{job.label}</p>
            <p className="text-xs text-foreground/60">Statut : {job.status}</p>
            <p className="text-xs text-foreground/60">Mis à jour : {job.updatedAt}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
