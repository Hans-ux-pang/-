import { NextResponse } from 'next/server';
import { sql, uuidv4, contentModeration } from '@/lib/db';
import { headers } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

function getUserFromToken(request) {
  const headersList = headers();
  const authHeader = headersList.get('authorization');
  const token = authHeader?.split(' ')[1];
  
  if (!token) return null;
  
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export async function POST(request) {
  try {
    const user = getUserFromToken(request);
    if (!user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const { title, content, category = 'general', tags = [] } = await request.json();

    if (!title || !content) {
      return NextResponse.json({ error: '标题和内容不能为空' }, { status: 400 });
    }

    if (title.length > 200) {
      return NextResponse.json({ error: '标题不能超过200字' }, { status: 400 });
    }

    const moderationResult = contentModeration(title + ' ' + content);
    const postId = uuidv4();
    const moderationStatus = moderationResult.approved ? 'approved' : 'rejected';

    await sql`
      INSERT INTO posts (id, user_id, title, content, category, tags, moderation_status, moderation_reason)
      VALUES (${postId}, ${user.userId}, ${title}, ${content}, ${category}, ${JSON.stringify(tags)}, ${moderationStatus}, ${moderationResult.message})
    `;

    return NextResponse.json({
      success: true,
      postId,
      moderation: moderationResult
    });
  } catch (error) {
    return NextResponse.json({ error: '创建帖子失败' }, { status: 500 });
  }
}
