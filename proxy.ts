import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

// 添加 proxy 函数（必须）
export function proxy(request: NextRequest) {
  // 这里可以添加你的代理逻辑
  // 例如：NextAuth 认证处理
  return NextResponse.next();
}

// 保留你的 config 配置
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};