import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import jwt from 'jsonwebtoken';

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

    const order = await Order.findById(params.id);
    if (order) {
      order.isDelivered = true;
      order.deliveredAt = new Date();

      const updatedOrder = await order.save();
      return NextResponse.json(updatedOrder);
    }
    return NextResponse.json({ message: 'Order not found' }, { status: 404 });
  } catch (error: any) {
    console.error('Order delivery update error:', error);
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}
