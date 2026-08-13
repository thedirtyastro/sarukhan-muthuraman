import { Redis } from "@upstash/redis";
import { NextRequest, NextResponse } from "next/server";

const redis = Redis.fromEnv();

// Each session sets a key that expires after 30s.
// Count = number of active keys matching the pattern.
const TTL = 30; // seconds

export async function POST(req: NextRequest) {
  const { sessionId } = await req.json();
  if (!sessionId) return NextResponse.json({ count: 0 });

  await redis.set(`visitor:${sessionId}`, 1, { ex: TTL });

  // Count active visitors
  const keys = await redis.keys("visitor:*");
  return NextResponse.json({ count: keys.length });
}
