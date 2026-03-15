import { sql } from '@vercel/postgres';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// 敏感词列表
const SENSITIVE_WORDS = [
  '赌博', '毒品', '色情', '暴力', '恐怖主义',
  '诈骗', '黑客', '攻击', '杀人', '自杀',
  '枪支', '炸弹', '炸药', '极端', '邪教'
];

// 内容审核
export function contentModeration(text) {
  const violations = [];
  const lowerText = text.toLowerCase();
  
  for (const word of SENSITIVE_WORDS) {
    if (lowerText.includes(word)) {
      violations.push(word);
    }
  }
  
  return {
    approved: violations.length === 0,
    violations,
    message: violations.length > 0 
      ? `内容包含敏感词: ${violations.join(', ')}` 
      : '内容审核通过'
  };
}

// 初始化数据库
export async function initDB() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        avatar TEXT DEFAULT NULL,
        bio TEXT DEFAULT '',
        is_verified INTEGER DEFAULT 0,
        created_at INTEGER DEFAULT EXTRACT(EPOCH FROM NOW()),
        updated_at INTEGER DEFAULT EXTRACT(EPOCH FROM NOW())
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS posts (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        category TEXT DEFAULT 'general',
        tags TEXT DEFAULT '[]',
        views INTEGER DEFAULT 0,
        likes INTEGER DEFAULT 0,
        status TEXT DEFAULT 'active',
        moderation_status TEXT DEFAULT 'approved',
        moderation_reason TEXT,
        created_at INTEGER DEFAULT EXTRACT(EPOCH FROM NOW()),
        updated_at INTEGER DEFAULT EXTRACT(EPOCH FROM NOW())
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS comments (
        id TEXT PRIMARY KEY,
        post_id TEXT NOT NULL,
        user_id TEXT NOT NULL,
        content TEXT NOT NULL,
        parent_id TEXT DEFAULT NULL,
        likes INTEGER DEFAULT 0,
        status TEXT DEFAULT 'active',
        moderation_status TEXT DEFAULT 'approved',
        created_at INTEGER DEFAULT EXTRACT(EPOCH FROM NOW())
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS likes (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        target_id TEXT NOT NULL,
        target_type TEXT NOT NULL,
        created_at INTEGER DEFAULT EXTRACT(EPOCH FROM NOW()),
        UNIQUE(user_id, target_id, target_type)
      )
    `;

    console.log('数据库初始化完成');
  } catch (error) {
    console.error('数据库初始化失败:', error);
  }
}

export { sql, uuidv4, bcrypt, jwt, JWT_SECRET };
