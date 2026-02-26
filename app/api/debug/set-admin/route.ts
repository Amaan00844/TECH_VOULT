import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    await dbConnect();

    const adminEmail = 'admin@gmail.com';
    const password = 'admin';
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.findOneAndUpdate(
      { email: adminEmail },
      { 
        email: adminEmail,
        password: hashedPassword,
        firstName: 'Default',
        lastName: 'Admin',
        role: 'admin' 
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ 
      message: 'Admin credentials established',
      email: user.email,
      role: user.role
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
