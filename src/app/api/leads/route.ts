import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// In-memory store for demo purposes (persists until server restart)
const globalForLeads = global as unknown as { mockLeads: any[] };
if (!globalForLeads.mockLeads) {
  globalForLeads.mockLeads = [];
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    console.log("[Memory Save] Lead saved:", data.businessName);
    
    // Add missing fields required by the UI if they don't exist
    const words = (data.businessName || "Unknown").split(" ");
    const init = words.length > 1 ? words[0][0] + words[1][0] : words[0].substring(0, 2);

    const newLead = {
      ...data,
      id: "lead_" + Date.now(),
      stage: data.stage || "new",
      lastContact: "Never",
      init: init.toUpperCase(),
      createdAt: new Date().toISOString()
    };
    
    globalForLeads.mockLeads.push(newLead);
    return NextResponse.json({ success: true, lead: newLead }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ leads: globalForLeads.mockLeads }, { status: 200 });
}

export async function DELETE(req: Request) {
  try {
    const { id, businessName } = await req.json();
    globalForLeads.mockLeads = globalForLeads.mockLeads.filter(
      (l) => l.id !== id && l.businessName !== businessName
    );
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 });
  }
}
