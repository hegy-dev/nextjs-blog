// app/api/hello/route.ts
import { NextResponse, NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
    // 1. 获取完整的 URL 字符串
    const { searchParams } = new URL(request.url);

    // 2. 获取特定的参数，例如 ?name=xxx
    const name = searchParams.get('name') || 'Guest';

    // 3. 返回处理后的结果
    return NextResponse.json({
        message: `Hello, ${name}!`,
        time: new Date().toISOString()
    });
}