import "dotenv/config";
process.env.PRISMA_CLIENT_ENGINE_TYPE = process.env.PRISMA_CLIENT_ENGINE_TYPE || "library";
import bcrypt from "bcrypt";

function rand<T>(arr: T[]) { return arr[Math.floor(Math.random()*arr.length)]; }
function sample<T>(arr: T[], n: number){ const a=[...arr]; const out: T[]=[]; while(out.length<n && a.length){ const i=Math.floor(Math.random()*a.length); out.push(a.splice(i,1)[0]); } return out; }

const cities = ["New York","San Francisco","Austin","Chicago","Seattle"]; 
const interestsPool = ["hiking","music","coffee","art","tech","books","gaming","yoga","cooking","travel"];


(async () => {
  const { PrismaClient } = await import("../lib/generated/prisma/client");
  const prisma = new PrismaClient({ log: ["error"] });


(async () => {
  const { PrismaClient } = await import("../lib/generated/prisma/client");
  const prisma = new PrismaClient({ log: ["error"] });

const cities = ["New York","San Francisco","Austin","Chicago","Seattle"]; 
const interestsPool = ["hiking","music","coffee","art","tech","books","gaming","yoga","cooking","travel"];

function rand<T>(arr: T[]) { return arr[Math.floor(Math.random()*arr.length)]; }
function sample<T>(arr: T[], n: number){ const a=[...arr]; const out: T[]=[]; while(out.length<n && a.length){ const i=Math.floor(Math.random()*a.length); out.push(a.splice(i,1)[0]); } return out; }

async function main(){
  // 10 demo users
  for(let i=1;i<=10;i++){
    const email = `demo${i}@example.com`;
    const passwordHash = await bcrypt.hash("password", 10);
    const user = await prisma.user.upsert({ where: { email }, update: {}, create: { email, passwordHash } });
    const interests = sample(interestsPool, 3);
    await prisma.profile.upsert({ where: { userId: user.id }, update: {}, create: { userId: user.id, displayName: `Demo ${i}`, bio: "Just a demo user", age: 20 + i, city: rand(cities), pronouns: null, interestsJson: JSON.stringify(interests) } });
  }
  // 2 demo matches between users 1-2 and 3-4 with messages
  const u1 = await prisma.user.findUniqueOrThrow({ where: { email: "demo1@example.com" } });
  const u2 = await prisma.user.findUniqueOrThrow({ where: { email: "demo2@example.com" } });
  const a = [u1.id, u2.id].sort();
  let m1 = await prisma.match.findFirst({ where: { userAId: a[0], userBId: a[1] } });
  if(!m1) m1 = await prisma.match.create({ data: { userAId: a[0], userBId: a[1] } });
  await prisma.message.createMany({ data: [
    { matchId: m1.id, senderId: u1.id, body: "Hey!" },
    { matchId: m1.id, senderId: u2.id, body: "Hi there" },
  ]});
  const u3 = await prisma.user.findUniqueOrThrow({ where: { email: "demo3@example.com" } });
  const u4 = await prisma.user.findUniqueOrThrow({ where: { email: "demo4@example.com" } });
  const b = [u3.id, u4.id].sort();
  let m2 = await prisma.match.findFirst({ where: { userAId: b[0], userBId: b[1] } });
  if(!m2) m2 = await prisma.match.create({ data: { userAId: b[0], userBId: b[1] } });
  await prisma.message.createMany({ data: [
    { matchId: m2.id, senderId: u3.id, body: "Want to grab coffee?" },
    { matchId: m2.id, senderId: u4.id, body: "Sure!" },
  ]});
}

main().then(()=>{ console.log("Seeded"); process.exit(0); }).catch(e=>{ console.error(e); process.exit(1); });
