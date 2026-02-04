import { fetchTweet } from "@/lib/syndication";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const { id } = params;

  if (!id || !/^\d+$/.test(id)) {
    return NextResponse.json(
      { error: "Invalid tweet ID" },
      { status: 400 }
    );
  }

  try {
    const tweet = await fetchTweet(id);
    return NextResponse.json(tweet);
  } catch (error) {
    console.error("[API] Tweet fetch error:", error.message);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
