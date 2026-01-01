import { prisma } from "@/lib/db";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { revalidatePath } from "next/cache";

async function getMessages(matchId: string){
  return prisma.message.findMany({ where: { matchId }, orderBy: { createdAt: "asc" } });
}

export default async function ChatPage({ params }: { params: { matchId: string } }){
  const session = await getServerSession(authOptions as any);
  const userId = (session as any)?.user?.id as string;
  if(!userId) return null;
  const match = await prisma.match.findUnique({ where: { id: params.matchId } });
  if(!match || (match.userAId !== userId && match.userBId !== userId)) return null;
  const messages = await getMessages(params.matchId);
  return (
    <div className="p-6 grid gap-3">
      <h1 className="text-2xl font-semibold">Chat</h1>
      <div className="border rounded p-3 min-h-64">
        {messages.map(m => (
          <div key={m.id} className={m.senderId===userId?"text-right":"text-left"}>
            <span className="inline-block px-2 py-1 rounded bg-gray-100 my-1">{m.body}</span>
          </div>
        ))}
      </div>
      <form action={`/api/chat/${params.matchId}`} method="post" className="flex gap-2">
        <input type="text" name="body" className="border rounded px-2 py-1 flex-1" placeholder="Type a message" />
        <button className="underline">Send</button>
      </form>
    </div>
  );
}
