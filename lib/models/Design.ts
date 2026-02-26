import mongoose, { Document, Schema } from 'mongoose';

export interface IDesign extends Document {
  name: string;
  previewImage: string;
  product: mongoose.Types.ObjectId;
  metadata?: any;
}

const designSchema = new Schema<IDesign>({
  name: { type: String, required: true },
  previewImage: { type: String, required: true },
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  metadata: { type: Schema.Types.Mixed }
}, {
  timestamps: true
});

export default mongoose.models.Design || mongoose.model<IDesign>('Design', designSchema);
