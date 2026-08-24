import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    // Using JokeAPI - a free, open-source joke API
    const response = await fetch("https://official-joke-api.appspot.com/random_joke", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch joke from external API");
    }

    const joke = await response.json();

    return NextResponse.json({
      success: true,
      setup: joke.setup,
      punchline: joke.punchline,
      type: joke.type,
      id: joke.id,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Failed to generate joke: " + err.message },
      { status: 500 }
    );
  }
}
