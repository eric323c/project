import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

export async function POST(req: Request){
  const session = await getServerSession(authOptions as any);
  if(!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const blockedId = String(form.get("blockedId"));
  const blockerId = (session as any).user.id as string;
  if(!blockedId || blockedId === blockerId) return NextResponse.redirect(new URL("/discover", req.url));
  await prisma.block.upsert({ where: { blockerId_blockedId: { blockerId, blockedId } }, update: {}, create: { blockerId, blockedId } });
  return NextResponse.redirect(new URL("/discover", req.url));
}
