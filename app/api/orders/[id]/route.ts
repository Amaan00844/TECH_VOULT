import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import Product from '@/lib/models/Product';
import Design from '@/lib/models/Design';
import User from '@/lib/models/User';
import jwt from 'jsonwebtoken';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await dbConnect();
    
    // Auth Check
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'secret_vault_88');

    const order = await Order.findById(params.id)
      .populate({ path: 'user', model: User, select: 'firstName lastName email' })
      .populate({ path: 'items.product', model: Product, select: 'name images' })
      .populate({ path: 'items.design', model: Design, select: 'name previewImage' });

    if (order) {
      const currentUserId = decoded?._id || decoded?.id || '';
      const currentUserIdStr = currentUserId.toString();
      const orderUserIdStr = order.user?._id?.toString() || order.user?.toString() || '';

      const logInfo = {
        orderId: params.id,
        orderUserId: orderUserIdStr,
        currentUserId: currentUserIdStr,
        role: decoded?.role,
        match: orderUserIdStr === currentUserIdStr
      };
      
      console.log('Order debugging:', logInfo);
      
      if (decoded.role !== 'admin' && orderUserIdStr !== currentUserIdStr) {
        return NextResponse.json({ 
          message: 'Not authorized for this requisition', 
          debug: logInfo 
        }, { status: 401 });
      }
      return NextResponse.json(order);
    }
    return NextResponse.json({ message: 'Order protocol not found in manifest' }, { status: 404 });
  } catch (error: any) {
    console.error('Order fetch error:', error);
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}
