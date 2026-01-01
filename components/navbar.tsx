import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { Button } from "@/components/ui/button";

export default async function Navbar(){
  const session = await getServerSession(authOptions as any);
  return (
    <nav className="border-b">
      <div className="max-w-4xl mx-auto p-4 flex items-center justify-between">
        <Link href="/">Wink</Link>
        {session ? (
          <div className="flex gap-3 items-center">
            <Link href="/discover">Discover</Link>
            <Link href="/matches">Matches</Link>
            <Link href="/profile">Profile</Link>
            <form action="/api/auth/signout" method="post"><Button variant="outline">Logout</Button></form>
          </div>
        ) : (
          <Link href="/auth"><Button>Login</Button></Link>
        )}
      </div>
    </nav>
  );
}
