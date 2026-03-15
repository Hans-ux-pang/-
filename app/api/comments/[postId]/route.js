import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(request, { params }) {
  try {
    const { postId } = params;

    const result = await sql`
      SELECT c.*, u.username, u.avatar
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.post_id = ${postId} AND c.status = 'active' AND c.moderation_status = 'approved'
      ORDER BY c.created_at ASC
    `;

    return NextResponse.json({ comments: result.rows });
  } catch (error) {
    return NextResponse.json({ error: '获取评论失败' }, { status: 500 });
  }
}
