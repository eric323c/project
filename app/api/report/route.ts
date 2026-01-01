import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

export async function POST(req: Request){
  const session = await getServerSession(authOptions as any);
  if(!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const reportedId = String(form.get("reportedId"));
  const reason = String(form.get("reason") || "");
  const details = String(form.get("details") || "");
  const reporterId = (session as any).user.id as string;
  if(!reportedId || !reason) return NextResponse.redirect(new URL("/discover", req.url));
  await prisma.report.create({ data: { reporterId, reportedId, reason, details: details || null } });
  return NextResponse.redirect(new URL("/discover", req.url));
}
