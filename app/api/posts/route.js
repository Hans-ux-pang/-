import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 20;
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const offset = (page - 1) * limit;

    let query = sql`
      SELECT p.*, u.username, u.avatar,
             (SELECT COUNT(*) FROM comments WHERE post_id = p.id AND status = 'active') as comment_count
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.status = 'active' AND p.moderation_status = 'approved'
    `;

    if (category && category !== 'all') {
      query = sql`
        SELECT p.*, u.username, u.avatar,
               (SELECT COUNT(*) FROM comments WHERE post_id = p.id AND status = 'active') as comment_count
        FROM posts p
        JOIN users u ON p.user_id = u.id
        WHERE p.status = 'active' AND p.moderation_status = 'approved' AND p.category = ${category}
        ORDER BY p.created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `;
    } else if (search) {
      query = sql`
        SELECT p.*, u.username, u.avatar,
               (SELECT COUNT(*) FROM comments WHERE post_id = p.id AND status = 'active') as comment_count
        FROM posts p
        JOIN users u ON p.user_id = u.id
        WHERE p.status = 'active' AND p.moderation_status = 'approved' 
          AND (p.title ILIKE ${`%${search}%`} OR p.content ILIKE ${`%${search}%`})
        ORDER BY p.created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `;
    } else {
      query = sql`
        SELECT p.*, u.username, u.avatar,
               (SELECT COUNT(*) FROM comments WHERE post_id = p.id AND status = 'active') as comment_count
        FROM posts p
        JOIN users u ON p.user_id = u.id
        WHERE p.status = 'active' AND p.moderation_status = 'approved'
        ORDER BY p.created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `;
    }

    const result = await query;
    
    const posts = result.rows.map(post => ({
      ...post,
      tags: JSON.parse(post.tags || '[]')
    }));

    return NextResponse.json({ posts, page, limit });
  } catch (error) {
    return NextResponse.json({ error: '获取帖子失败' }, { status: 500 });
  }
}
