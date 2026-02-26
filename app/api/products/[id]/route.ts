import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/lib/models/Product';
import jwt from 'jsonwebtoken';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect();
    const product = await Product.findById(params.id);
    if (product) {
      product.viewCount = (product.viewCount || 0) + 1;
      await product.save();
      return NextResponse.json(product);
    }
    return NextResponse.json({ message: 'Product not found' }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect();
    
    // Admin Auth Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_vault_88');
    if (decoded.role !== 'admin') {
      return NextResponse.json({ message: 'Not authorized as an admin' }, { status: 401 });
    }

    const body = await req.json();
    const product = await Product.findById(params.id);

    if (product) {
      Object.assign(product, body);
      const updatedProduct = await product.save();
      return NextResponse.json(updatedProduct);
    }
    return NextResponse.json({ message: 'Product not found' }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ message: 'Invalid update data', error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect();
    
    // Admin Auth Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_vault_88');
    if (decoded.role !== 'admin') {
      return NextResponse.json({ message: 'Not authorized as an admin' }, { status: 401 });
    }

    const product = await Product.findById(params.id);
    if (product) {
      product.status = 'archived';
      await product.save();
      return NextResponse.json({ message: 'Product archived' });
    }
    return NextResponse.json({ message: 'Product not found' }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}
