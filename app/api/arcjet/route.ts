import { aj } from "@/lib/arcjet";
import { currentUser } from "@clerk/nextjs/server";

import { NextResponse } from "next/server";



export async function GET(req: Request) {
  const user = await currentUser(); // Replace with your authenticated user ID
  const decision = await aj.protect(req, { userId:user?.primaryEmailAddress?.emailAddress??'', requested: 5 }); // Deduct 5 tokens from the bucket
  console.log("Arcjet decision", decision);

  if (decision.isDenied()) {
    return NextResponse.json(
      { error: "Too Many Requests", reason: decision.reason },
      { status: 429 },
    );
  }

  return NextResponse.json({ message: "Hello world" });
}