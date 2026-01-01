import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions as any);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const toUserId = String(form.get("toUserId"));
  if (!toUserId) return NextResponse.json({ error: "Bad" }, { status: 400 });
  const fromUserId = (session as any).user.id as string;
  if (fromUserId === toUserId) return NextResponse.json({ ok: true });
  await prisma.wink.upsert({
    where: { fromUserId_toUserId: { fromUserId, toUserId } },
    update: {},
    create: { fromUserId, toUserId },
  });
  const mutual = await prisma.wink.findFirst({ where: { fromUserId: toUserId, toUserId: fromUserId } });
  if (mutual) {
    const [a, b] = [fromUserId, toUserId].sort();
    const exists = await prisma.match.findFirst({ where: { userAId: a, userBId: b } });
    if (!exists) await prisma.match.create({ data: { userAId: a, userBId: b } });
  }
  return NextResponse.redirect(new URL("/matches", req.url));
}
