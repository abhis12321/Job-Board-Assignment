import { Jobs } from "@/db/JobCollectionModel";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  try {
    const JobData = await Jobs.findById(params.id);
    return NextResponse.json(JobData, { status: 200 });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json({ message: error.message }, { status: 504 });
  }
}

export async function PUT(req, { params }) {
  try {
    const data = await req.json();
    const updatedJob = await Jobs.findByIdAndUpdate(params.id, data, {
      new: true, // Return the updated document
      runValidators: true, // Optional: ensure data is valid
    });
    return NextResponse.json(updatedJob, { status: 200 });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json({ message: error.message }, { status: 504 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await Jobs.findByIdAndDelete(params.id);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.log(error.message);
    return NextResponse.json({ message: error.message }, { status: 504 });
  }
}
