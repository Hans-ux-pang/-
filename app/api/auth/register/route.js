import { NextResponse } from 'next/server';
import { sql, uuidv4, bcrypt, jwt, JWT_SECRET, contentModeration } from '@/lib/db';

export async function POST(request) {
  try {
    const { email, username, password } = await request.json();

    if (!email || !username || !password) {
      return NextResponse.json({ error: '请填写所有必填字段' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: '密码至少需要6位' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: '邮箱格式不正确' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    await sql`
      INSERT INTO users (id, email, username, password)
      VALUES (${userId}, ${email}, ${username}, ${hashedPassword})
    `;

    return NextResponse.json({
      success: true,
      message: '注册成功',
      userId
    });
  } catch (error) {
    if (error.message.includes('unique constraint')) {
      return NextResponse.json({ error: '邮箱或用户名已被注册' }, { status: 400 });
    }
    return NextResponse.json({ error: '注册失败' }, { status: 500 });
  }
}
