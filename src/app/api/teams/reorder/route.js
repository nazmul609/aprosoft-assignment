import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Team from "@/models/Team";

// POST reorder teams
export async function POST(request) {
  try {
    await dbConnect();

    const { teams } = await request.json();

    if (!teams || !Array.isArray(teams)) {
      return NextResponse.json(
        { success: false, error: "Invalid teams data" },
        { status: 400 }
      );
    }

    // Update order for each team
    const updatePromises = teams.map((team, index) =>
      Team.findByIdAndUpdate(team._id, { order: index })
    );

    await Promise.all(updatePromises);

    return NextResponse.json({
      success: true,
      message: "Teams reordered successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

