import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  displayName: z.string().min(1),
  bio: z.string().min(1),
  age: z.number().int().min(18).max(120),
  city: z.string().min(1),
  pronouns: z.string().optional().nullable(),
  interests: z.array(z.string()).default([]),
  photoUrl: z.string().optional().nullable(),
});

export async function GET() {
  const session = await getServerSession(authOptions as any);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const profile = await prisma.profile.findUnique({ where: { userId: session.user.id } });
  return NextResponse.json({ profile });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions as any);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid" }, { status: 400 });
  const { interests, pronouns, ...rest } = parsed.data as any;
  const interestsJson = JSON.stringify(interests || []);
  const data = { ...rest, pronouns: pronouns || null, interestsJson } as any;
  const profile = await prisma.profile.upsert({
    where: { userId: session.user.id },
    update: data,
    create: { userId: session.user.id, ...data },
  });
  return NextResponse.json({ profile });
}
