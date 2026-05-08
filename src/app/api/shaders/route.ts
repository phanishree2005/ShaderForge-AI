import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '../../../lib/db';
import Shader from '../../../models/Shader';

export async function POST(req: NextRequest) {
  try {
    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
    }
    const body = await req.json();
    const { name, code } = body;

    if (!code) {
      return NextResponse.json({ error: 'Shader code is required' }, { status: 400 });
    }

    const shader = await Shader.create({
      name: name || 'Untitled Shader',
      code
    });

    return NextResponse.json({ success: true, data: shader });
  } catch (error: any) {
    console.error('Save Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    const conn = await dbConnect();
    if (!conn) {
      return NextResponse.json({ success: true, data: [] }); // Return empty list if no DB
    }
    const shaders = await Shader.find({}).sort({ updatedAt: -1 }).limit(20);
    return NextResponse.json({ success: true, data: shaders });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
