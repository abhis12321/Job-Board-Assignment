import { Jobs } from "@/db/JobCollectionModel";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    const all_job_openings = await Jobs.find();
    return NextResponse.json(all_job_openings, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 505 });
  }
};

export const POST = async (req) => {
  try {
    const formData = await req.json();
    const nv_job = new Jobs(formData);
    await nv_job.save();
    return NextResponse.json(nv_job, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 505 });
  }
};
