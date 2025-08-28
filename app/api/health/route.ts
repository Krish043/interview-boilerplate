// src/app/api/health/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  // Simple health check response
  return NextResponse.json({ status: 'OK', message: 'Server is healthy' });
}