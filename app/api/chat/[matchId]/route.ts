import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

export async function POST(req: Request, { params }: { params: { matchId: string } }){
  const session = await getServerSession(authOptions as any);
  if(!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const body = String(form.get("body") || "").trim();
  if(!body) return NextResponse.redirect(new URL(`/chat/${params.matchId}`, req.url));
  const match = await prisma.match.findUnique({ where: { id: params.matchId } });
  const userId = (session as any).user.id as string;
  if(!match || (match.userAId !== userId && match.userBId !== userId)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  await prisma.message.create({ data: { matchId: params.matchId, senderId: userId, body } });
  return NextResponse.redirect(new URL(`/chat/${params.matchId}`, req.url));
}
