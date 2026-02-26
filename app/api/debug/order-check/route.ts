import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import mongoose from 'mongoose';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    
    if (!id) return NextResponse.json({ message: 'ID required' }, { status: 400 });
    
    await dbConnect();
    
    const order = await Order.findById(id).lean();
    if (!order) return NextResponse.json({ message: 'Order not found in DB' }, { status: 404 });
    
    return NextResponse.json({
      orderId: order._id,
      userId: order.user,
      itemsCount: order.items?.length,
      items: order.items,
      raw: order
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
