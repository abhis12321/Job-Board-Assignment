import mongoose from "mongoose";
import { dbConnect } from "./dbConnect";

dbConnect();
const job_schema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  location: {
    type: String,
  },
  description: {
    type: String,
    required: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

export const Jobs = mongoose.models.Jobs || mongoose.model("Jobs", job_schema);
