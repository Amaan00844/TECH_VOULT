import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Cart from '@/lib/models/Cart';
import jwt from 'jsonwebtoken';

export async function PATCH(req: Request, { params }: { params: { itemId: string } }) {
  try {
    await dbConnect();

    // Auth Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_vault_88');

    const { quantity } = await req.json();
    const cart = await Cart.findOne({ user: decoded._id || decoded.id });

    if (!cart) {
      return NextResponse.json({ message: 'Cart not found' }, { status: 404 });
    }

    const item = cart.items.find((item: any) => item._id?.toString() === params.itemId);
    
    if (!item) {
      return NextResponse.json({ message: 'Item not found in cart' }, { status: 404 });
    }

    item.quantity = quantity;
    await cart.save();
    
    await cart.populate([
      { path: 'items.product', select: 'name images basePrice' },
      { path: 'items.design', select: 'name previewImage' }
    ]);

    return NextResponse.json(cart);
  } catch (error: any) {
    console.error('Update cart item error:', error);
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { itemId: string } }) {
  try {
    await dbConnect();

    // Auth Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_vault_88');

    const cart = await Cart.findOne({ user: decoded._id || decoded.id });

    if (!cart) {
      return NextResponse.json({ message: 'Cart not found' }, { status: 404 });
    }

    cart.items = cart.items.filter((item: any) => item._id?.toString() !== params.itemId);
    await cart.save();
    
    await cart.populate([
      { path: 'items.product', select: 'name images basePrice' },
      { path: 'items.design', select: 'name previewImage' }
    ]);

    return NextResponse.json(cart);
  } catch (error: any) {
    console.error('Remove from cart error:', error);
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}
