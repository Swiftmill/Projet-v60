import { requireAdmin } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export default async function AdminUsersPage() {
  await requireAdmin();
  const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' }, take: 100 });

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <h1 className="text-3xl font-semibold">Utilisateurs</h1>
      <table className="w-full table-fixed border-collapse text-sm">
        <thead className="text-left text-foreground/60">
          <tr>
            <th className="pb-2">Email</th>
            <th className="pb-2">Nom</th>
            <th className="pb-2">Rôle</th>
            <th className="pb-2">Créé le</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {users.map((user) => (
            <tr key={user.id}>
              <td className="py-2">{user.email}</td>
              <td>{user.name}</td>
              <td>{user.role}</td>
              <td>{user.createdAt.toISOString().slice(0, 10)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
