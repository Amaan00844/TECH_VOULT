import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import jwt from 'jsonwebtoken';

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect();

    // Auth Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_vault_88');

    const order = await Order.findById(params.id);
    if (order) {
      const body = await req.json();
      order.isPaid = true;
      order.paidAt = new Date();
      order.paymentResult = {
        id: body.id || 'MOCK_PAYMENT_ID',
        status: body.status || 'SUCCESS',
        update_time: body.update_time || new Date().toISOString(),
        email_address: body.email_address || decoded.email,
      };

      const updatedOrder = await order.save();
      return NextResponse.json(updatedOrder);
    }
    return NextResponse.json({ message: 'Order not found' }, { status: 404 });
  } catch (error: any) {
    console.error('Order payment update error:', error);
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}
