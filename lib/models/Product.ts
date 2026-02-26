import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  category: string;
  tags: string[];
  basePrice: number;
  compareAtPrice?: number;
  images: {
    url: string;
    alt: string;
    isPrimary: boolean;
    order: number;
  }[];
  variants: {
    name: string;
    sku: string;
    attributes: {
      size?: string;
      color?: string;
      material?: string;
    };
    price: number;
    stock: number;
    image?: string;
    isAvailable: boolean;
  }[];
  customization?: {
    enabled: boolean;
    printAreas: {
      name: string;
      type: string;
      dimensions: { width: number; height: number };
      position: { x: number; y: number };
    }[];
  };
  printSpecifications?: {
    printMethod: string;
    printArea: string;
  };
  shipping?: {
    weight: number;
    dimensions: { length: number; width: number; height: number };
  };
  seo?: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  ratings?: {
    average: number;
    count: number;
  };
  status: 'draft' | 'active' | 'archived';
  featured: boolean;
  salesCount: number;
  viewCount: number;
  createdBy?: mongoose.Types.ObjectId;
}

const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  slug: { type: String, unique: true, index: true },
  description: { type: String, required: true },
  shortDescription: { type: String },
  category: { type: String, required: true, index: true },
  tags: [{ type: String }],
  basePrice: { type: Number, required: true },
  compareAtPrice: { type: Number },
  images: [{
    url: { type: String, required: true },
    alt: { type: String },
    isPrimary: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  }],
  variants: [{
    name: { type: String },
    sku: { type: String, unique: true, sparse: true },
    attributes: {
      size: { type: String },
      color: { type: String },
      material: { type: String }
    },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    image: { type: String },
    isAvailable: { type: Boolean, default: true }
  }],
  customization: {
    enabled: { type: Boolean, default: false },
    printAreas: [{
      name: String,
      type: String,
      dimensions: { width: Number, height: Number },
      position: { x: Number, y: Number }
    }]
  },
  printSpecifications: {
    printMethod: String,
    printArea: String
  },
  shipping: {
    weight: Number,
    dimensions: { length: Number, width: Number, height: Number }
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String]
  },
  ratings: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  status: { type: String, enum: ['draft', 'active', 'archived'], default: 'active' },
  featured: { type: Boolean, default: false },
  salesCount: { type: Number, default: 0 },
  viewCount: { type: Number, default: 0 },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

productSchema.pre('save', async function(this: any) {
  if (!this.isModified('name')) return;
  this.slug = this.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
});

export default mongoose.models.Product || mongoose.model<IProduct>('Product', productSchema);
