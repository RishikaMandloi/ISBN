import mongoose from "mongoose";

const entrySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    id: { type: String, required: true, trim: true },
    working: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    village: { type: String, required: true, trim: true },
    tehsil: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true },
    dob: { type: String, required: true, trim: true },
    age: { type: String, required: true, trim: true },
    maritalStatus: { type: String, required: true, trim: true },
    gender: { type: String, required: true, trim: true },
    education: { type: String, required: true, trim: true },
    appliedDate: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default mongoose.models.Entry || mongoose.model("Entry", entrySchema);
