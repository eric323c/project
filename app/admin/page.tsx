import { prisma } from "@/lib/db";

export default async function AdminPage(){
  const reports = await prisma.report.findMany({ orderBy: { createdAt: "desc" }, include: { reported: { include: { profile: true } }, reporter: { include: { profile: true } } } as any });
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Reports</h1>
      <ul className="space-y-3">
        {reports.map(r => (
          <li key={r.id} className="border rounded p-3">
            <div className="font-semibold">{r.reason}</div>
            <div className="text-sm text-gray-500">From: {r.reporter?.profile?.displayName ?? r.reporter?.email} • About: {r.reported?.profile?.displayName ?? r.reported?.email}</div>
            {r.details && <p className="mt-1 text-sm">{r.details}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
