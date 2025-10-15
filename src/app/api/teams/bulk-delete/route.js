import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Team from "@/models/Team";

// POST bulk delete teams
export async function POST(request) {
  try {
    await dbConnect();

    const { ids } = await request.json();

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid team IDs" },
        { status: 400 }
      );
    }

    await Team.deleteMany({ _id: { $in: ids } });

    return NextResponse.json({
      success: true,
      message: `${ids.length} team(s) deleted successfully`,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

