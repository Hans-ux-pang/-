import { NextResponse } from 'next/server';

export async function GET() {
  const categories = [
    { id: 'general', name: '综合讨论', icon: '💬' },
    { id: 'mystery', name: '未解之谜', icon: '🔮' },
    { id: 'conspiracy', name: '阴谋论', icon: '🕵️' },
    { id: 'supernatural', name: '超自然', icon: '👻' },
    { id: 'ancient', name: '古代文明', icon: '🏛️' },
    { id: 'alien', name: '外星生命', icon: '👽' },
    { id: 'paranormal', name: '灵异事件', icon: '🌙' },
    { id: 'secret', name: '机密档案', icon: '📁' }
  ];
  
  return NextResponse.json({ categories });
}
