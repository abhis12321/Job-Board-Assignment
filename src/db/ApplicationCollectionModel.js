import mongoose from "mongoose";
import { dbConnect } from "./dbConnect";

dbConnect();
const application_schema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  resumeUrl: {
    type: String,
    required: true,
  },
  coverLetter: {
    type: String,
  },
  submitted_at: {
    type: Date,
    default: Date.now,
  },
});

// ✅ Compound index to prevent duplicate applications for same job and email
application_schema.index({ jobId: 1, email: 1 }, { unique: true });

export const Applications =
  mongoose.models.Applications ||
  mongoose.model("Applications", application_schema);
