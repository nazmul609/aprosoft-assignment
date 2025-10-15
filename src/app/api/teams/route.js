import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Team from "@/models/Team";

// GET all teams
export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");

    let query = {};
    if (search) {
      query = {
        $or: [
          { teamName: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { "members.name": { $regex: search, $options: "i" } },
        ],
      };
    }

    const teams = await Team.find(query).sort({ order: 1, createdAt: -1 });
    return NextResponse.json({ success: true, data: teams });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

// POST create new team
export async function POST(request) {
  try {
    await dbConnect();

    const body = await request.json();

    // Get the highest order number and increment
    const maxOrderTeam = await Team.findOne().sort({ order: -1 });
    const newOrder = maxOrderTeam ? maxOrderTeam.order + 1 : 0;

    const team = await Team.create({
      ...body,
      order: newOrder,
    });

    return NextResponse.json({ success: true, data: team }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

