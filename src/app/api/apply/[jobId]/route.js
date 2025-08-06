import { Applications } from "@/db/ApplicationCollectionModel";
import { NextResponse } from "next/server";

export async function POST(req, { params }) {
  try {
    const jobId = params.jobId;
    const body = await req.json();

    const { name, email, resumeUrl, coverLetter } = body;

    if (!name || !email || !resumeUrl) {
      return NextResponse.json(
        { message: "Name, email, and resume URL are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "Please provide a valid email address" },
        { status: 400 }
      );
    }

    // Validate URL format
    try {
      new URL(resumeUrl);
    } catch {
      return NextResponse.json(
        { message: "Please provide a valid resume URL" },
        { status: 400 }
      );
    }

    const nv_application = new Applications({ name, email, resumeUrl, jobId });
    await nv_application.save();
    return NextResponse.json(nv_application, { status: 202 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 504 });
  }
}
