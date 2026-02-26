import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import User from '@/lib/models/User';
import Product from '@/lib/models/Product';
import jwt from 'jsonwebtoken';

export async function GET(req: Request) {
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

    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'customer' });
    const totalProducts = await Product.countDocuments();
    
    // Revenue calculations
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    const orders = await Order.find({ isPaid: true });
    const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

    const weekOrders = orders.filter(o => new Date(o.createdAt) >= startOfWeek);
    const monthOrders = orders.filter(o => new Date(o.createdAt) >= startOfMonth);
    const yearOrders = orders.filter(o => new Date(o.createdAt) >= startOfYear);

    const weeklyRevenue = weekOrders.reduce((acc, o) => acc + o.totalPrice, 0);
    const monthlyRevenue = monthOrders.reduce((acc, o) => acc + o.totalPrice, 0);
    const yearlyRevenue = yearOrders.reduce((acc, o) => acc + o.totalPrice, 0);

    // Customer purchase summary
    const customerStats = await Order.aggregate([
      { $match: { isPaid: true } },
      { $group: {
          _id: '$user',
          totalSpent: { $sum: '$totalPrice' },
          orderCount: { $sum: 1 },
          productCount: { $sum: { $size: '$items' } }
      }},
      { $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'userInfo'
      }},
      { $unwind: '$userInfo' },
      { $project: {
          _id: 1,
          totalSpent: 1,
          orderCount: 1,
          productCount: 1,
          name: { $concat: ['$userInfo.firstName', ' ', '$userInfo.lastName'] },
          email: '$userInfo.email'
      }},
      { $sort: { totalSpent: -1 } }
    ]);

    return NextResponse.json({
      totalOrders,
      totalUsers,
      totalProducts,
      totalRevenue,
      analytics: {
        weeklyRevenue,
        monthlyRevenue,
        yearlyRevenue
      },
      customerStats
    });
  } catch (error: any) {
    console.error('Admin stats error:', error);
    return NextResponse.json({ message: 'Server error', error: error.message }, { status: 500 });
  }
}
