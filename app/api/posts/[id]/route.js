import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      SELECT p.*, u.username, u.avatar, u.bio as author_bio
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.id = ${id} AND p.status = 'active'
    `;

    if (result.rows.length === 0) {
      return NextResponse.json({ error: '帖子不存在' }, { status: 404 });
    }

    const post = result.rows[0];
    post.tags = JSON.parse(post.tags || '[]');

    // 增加浏览量
    await sql`UPDATE posts SET views = views + 1 WHERE id = ${id}`;

    return NextResponse.json({ post });
  } catch (error) {
    return NextResponse.json({ error: '获取帖子失败' }, { status: 500 });
  }
}
