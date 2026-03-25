import { NextRequest, NextResponse } from 'next/server';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const group = searchParams.get('group');

  if (!group || !['A', 'B', 'C'].includes(group)) {
    return NextResponse.json(
      { error: 'Invalid or missing group parameter' },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(`${API_BASE}/stage-rules`);
    if (!res.ok) {
      throw new Error(`Backend API error: ${res.status}`);
    }
    
    const allRules = await res.json();
    
    // Filter rules by group and sort by stage
    const filteredRules = Array.isArray(allRules)
      ? allRules
          .filter((rule: any) => rule.group === group)
          .sort((a: any, b: any) => a.stage.localeCompare(b.stage))
      : [];

    return NextResponse.json(filteredRules);
  } catch (error) {
    console.error('Error fetching stage rules:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stage rules' },
      { status: 500 }
    );
  }
}
