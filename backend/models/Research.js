import mongoose from "mongoose";

const researchSchema = new mongoose.Schema(
  {
    topic: {
      type: String,
      required: true,
      trim: true,
    },
    article: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["completed", "failed"],
      default: "completed",
    },
    errorMessage: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Research", researchSchema);
