import mongoose, { Schema, Document } from 'mongoose';

export interface IShader extends Document {
  name: string;
  code: string;
  authorId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ShaderSchema: Schema = new Schema({
  name: { type: String, required: true, default: 'Untitled Shader' },
  code: { type: String, required: true },
  authorId: { type: String },
}, {
  timestamps: true
});

export default mongoose.models.Shader || mongoose.model<IShader>('Shader', ShaderSchema);
