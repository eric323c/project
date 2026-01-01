import { prisma } from "@/lib/db";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

async function getUsers(userId: string){
  const blocks = await prisma.block.findMany({ where: { OR: [{ blockerId: userId }, { blockedId: userId }] } });
  const blockedIds = new Set(blocks.flatMap(b => [b.blockerId, b.blockedId]));
  const users = await prisma.user.findMany({ include: { profile: true } });
  return users.filter(u => u.id !== userId && !blockedIds.has(u.id));
}

export default async function DiscoverPage(){
  const session = await getServerSession(authOptions as any);
  const userId = (session as any)?.user?.id as string;
  const users = userId ? await getUsers(userId) : [];
  return (
    <div className="p-6 grid gap-4">
      <h1 className="text-2xl font-semibold mb-2">Discover</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {users.map(u => (
          <div key={u.id} className="border rounded p-4">
            <div className="font-semibold">{u.profile?.displayName ?? u.email}</div>
            <div className="text-sm text-gray-500">{u.profile?.city}</div>
            <form action={`/api/wink`} method="post" className="mt-2">
              <input type="hidden" name="toUserId" value={u.id} />
              <button className="underline text-blue-600">Send wink</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
