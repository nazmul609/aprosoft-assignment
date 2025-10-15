import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Team from "@/models/Team";

// PATCH update approval status
export async function PATCH(request, { params }) {
  try {
    await dbConnect();

    const { approvalType, status } = await request.json();

    if (!approvalType || !status) {
      return NextResponse.json(
        { success: false, error: "Missing approval type or status" },
        { status: 400 }
      );
    }

    const updateField =
      approvalType === "manager" ? "managerApproval" : "directorApproval";

    const team = await Team.findByIdAndUpdate(
      params.id,
      { [updateField]: status },
      { new: true }
    );

    if (!team) {
      return NextResponse.json(
        { success: false, error: "Team not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: team,
      message: "Team Status Saved",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

