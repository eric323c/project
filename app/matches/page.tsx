import { prisma } from "@/lib/db";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function MatchesPage(){
  const session = await getServerSession(authOptions as any);
  const userId = (session as any)?.user?.id as string;
  if(!userId) return null;
  const matches = await prisma.match.findMany({ where: { OR: [{ userAId: userId }, { userBId: userId }] }, include: { userA: { include: { profile: true } }, userB: { include: { profile: true } } } });
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-2">Matches</h1>
      <ul className="space-y-3">
        {matches.map(m => {
          const other = m.userAId === userId ? m.userB : m.userA;
          return (
            <li key={m.id} className="border rounded p-3 flex items-center justify-between">
              <div>
                <div className="font-semibold">{other?.profile?.displayName ?? other?.email}</div>
                <div className="text-sm text-gray-500">{other?.profile?.city}</div>
              </div>
              <Link className="underline" href={`/chat/${m.id}`}>Chat</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
