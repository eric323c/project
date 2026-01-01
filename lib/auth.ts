import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
export const requireSession = async () => {
  const session = await getServerSession(authOptions as any);
  if (!session) throw new Error("Unauthorized");
  return session;
};
