import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import Product from '@/lib/models/Product';
import Cart from '@/lib/models/Cart';
import jwt from 'jsonwebtoken';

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

    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice,
    } = await req.json();

    if (orderItems && orderItems.length === 0) {
      return NextResponse.json({ message: 'No order items' }, { status: 400 });
    }

    // Standardize order items and ensure all fields are satisfied
    const reconciledItems = await Promise.all((orderItems || []).map(async (item: any) => {
      let finalPrice = item.price;
      if (!finalPrice || finalPrice === 0) {
        const p = await Product.findById(item.product);
        finalPrice = p?.price || p?.basePrice || 0;
      }
      return {
        product: item.product,
        quantity: item.quantity || 1,
        price: finalPrice,
        design: item.design
      };
    }));

    const order = new Order({
      items: reconciledItems,
      user: decoded._id || decoded.id,
      shippingAddress: {
        address: shippingAddress?.address || shippingAddress?.street || 'N/A',
        city: shippingAddress?.city || 'N/A',
        postalCode: shippingAddress?.postalCode || shippingAddress?.zip || 'N/A',
        country: shippingAddress?.country || 'United States'
      },
      paymentMethod: paymentMethod || 'Credit Card',
      itemsPrice: itemsPrice || (reconciledItems.reduce((acc, item) => acc + (item.price * item.quantity), 0)) || 0,
      shippingPrice: shippingPrice || 0,
      taxPrice: taxPrice || 0,
      totalPrice: totalPrice || 0,
    });

    const createdOrder = await order.save();

    // Clear cart after order
    await Cart.findOneAndUpdate({ user: decoded._id || decoded.id }, { items: [], totalPrice: 0 });

    return NextResponse.json(createdOrder, { status: 201 });
  } catch (error: any) {
    console.error('Order creation error:', error);
    return NextResponse.json({ message: 'Error creating order', error: error.message }, { status: 400 });
  }
}
