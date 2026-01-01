"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function OnboardingPage(){
  const [loading, setLoading] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [age, setAge] = useState(18);
  const [city, setCity] = useState("");
  const [pronouns, setPronouns] = useState("");
  const [interests, setInterests] = useState("");

  async function submit(e: React.FormEvent){
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ displayName, bio, age: Number(age), city, pronouns, interests: interests.split(",").map(i=>i.trim()).filter(Boolean) }) });
    setLoading(false);
    if(res.ok) window.location.href = "/discover";
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Onboarding</h1>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <Label>Display name</Label>
          <Input value={displayName} onChange={e=>setDisplayName(e.target.value)} />
        </div>
        <div>
          <Label>Bio</Label>
          <Textarea value={bio} onChange={e=>setBio(e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Age</Label>
            <Input type="number" value={age} onChange={e=>setAge(Number(e.target.value))} />
          </div>
          <div>
            <Label>City</Label>
            <Input value={city} onChange={e=>setCity(e.target.value)} />
          </div>
        </div>
        <div>
          <Label>Pronouns (optional)</Label>
          <Input value={pronouns} onChange={e=>setPronouns(e.target.value)} />
        </div>
        <div>
          <Label>Interests (comma-separated)</Label>
          <Input value={interests} onChange={e=>setInterests(e.target.value)} />
        </div>
        <Button type="submit" disabled={loading}>{loading?"Saving...":"Save"}</Button>
      </form>
    </div>
  );
}
