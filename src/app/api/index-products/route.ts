import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      message:
        "Product search reads from the database. A separate search index is not required.",
    },
    { status: 200 }
  );
}
