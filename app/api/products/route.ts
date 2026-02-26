import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Product from '@/lib/models/Product';
import jwt from 'jsonwebtoken';

export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const limit = Number(searchParams.get('limit')) || 48;
    const page = Number(searchParams.get('pageNumber')) || 1;
    const keyword = searchParams.get('keyword')
      ? {
          name: {
            $regex: searchParams.get('keyword') as string,
            $options: 'i',
          },
        }
      : {};

    const category = searchParams.get('category');
    const filter: any = { ...keyword, status: { $ne: 'archived' } };
    if (category && category !== 'All') filter.category = category;

    const count = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .limit(limit)
      .skip(limit * (page - 1))
      .sort({ createdAt: -1 });

    return NextResponse.json({ products, page, pages: Math.ceil(count / limit), total: count });
  } catch (error: any) {
    console.error('Products fetch error:', error);
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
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
    const product = new Product({
      ...body,
      createdBy: decoded._id || decoded.id,
    });

    const createdProduct = await product.save();
    return NextResponse.json(createdProduct, { status: 201 });
  } catch (error: any) {
    console.error('Product creation error:', error);
    return NextResponse.json({ message: 'Invalid product data', error: error.message }, { status: 400 });
  }
}
