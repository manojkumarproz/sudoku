import mongoose, { Schema, Document, Types } from "mongoose";

export interface IQueuedOp {
  type: "progress" | "complete";
  payload: any;
  clientTs: number;
}

export interface IDeviceQueue extends Document {
  deviceId: string;
  userId?: Types.ObjectId;
  ops: IQueuedOp[];
  processed: boolean;
  createdAt: Date;
}

const deviceQueueSchema = new Schema<IDeviceQueue>(
  {
    deviceId: { type: String, required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    ops: { type: [Object], default: [] },
    processed: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const DeviceQueue = mongoose.model<IDeviceQueue>("DeviceQueue", deviceQueueSchema);
