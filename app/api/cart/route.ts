import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Cart from '@/lib/models/Cart';
import jwt from 'jsonwebtoken';

export async function GET(req: Request) {
  try {
    await dbConnect();

    // Auth Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_vault_88');

    let cart = await Cart.findOne({ user: decoded._id || decoded.id })
      .populate('items.product', 'name images basePrice')
      .populate('items.design', 'name previewImage');

    if (!cart) {
      cart = await Cart.create({ user: decoded._id || decoded.id, items: [], totalPrice: 0 });
    }

    return NextResponse.json(cart);
  } catch (error: any) {
    console.error('Get cart error:', error);
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    
    // Auth Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_vault_88');

    const { productId, designId, quantity, price } = await req.json();

    let cart = await Cart.findOne({ user: decoded._id || decoded.id });

    if (!cart) {
      cart = new Cart({ user: decoded._id || decoded.id, items: [], totalPrice: 0 });
    }

    // Check if item already exists with the same product and design
    const itemIndex = cart.items.findIndex((item: any) => 
      item.product.toString() === productId && 
      (item.design?.toString() === (designId || null))
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, design: designId, quantity, price });
    }

    await cart.save();
    
    await cart.populate([
      { path: 'items.product', select: 'name images basePrice' },
      { path: 'items.design', select: 'name previewImage' }
    ]);

    return NextResponse.json(cart, { status: 201 });
  } catch (error: any) {
    console.error('Add to cart error:', error);
    return NextResponse.json({ message: 'Error adding to cart', error: error.message }, { status: 400 });
  }
}
