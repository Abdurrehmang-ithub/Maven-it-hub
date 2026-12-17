import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { lead } = data;

    // Simulate AI generation time
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Generate a mockup email based on the lead
    const industry = lead.category || "Business";
    const name = lead.businessName || "your team";
    
    let subject = `Quick question regarding ${name}'s digital presence in ${lead.city || 'your area'}`;
    let body = `Hi Team at ${name},\n\nI was doing some research on ${industry}s in the area and noticed your strong physical presence. However, I found a few gaps in your digital strategy that might be costing you local searches to competitors.\n\n`;

    if (!lead.website) {
       body += `Specifically, I couldn't find a dedicated, high-converting website for your business. In today's market, having a strong landing page is critical for capturing inbound interest.\n\n`;
    } else {
       body += `While you do have a baseline website, it currently lacks the high-converting landing page structure we've seen work best for the ${industry} sector.\n\n`;
    }

    if (!lead.phone) {
       body += `I also noticed there isn't a clear, direct contact number listed online, which creates friction for potential clients trying to reach you.\n\n`;
    }

    body += `At Maven IT Hub, we specialize in helping local businesses like yours bridge these exact gaps. We'd love to show you a quick audit of how we can help you capture that lost traffic.\n\nWould you be open to a brief 10-minute chat next week to discuss this?\n\nBest regards,\nFarukh Habib\nMaven IT Hub`;

    const emailDraft = {
      subject,
      body
    };

    return NextResponse.json({ success: true, email: emailDraft }, { status: 200 });
  } catch (error) {
    console.error("Email generation error:", error);
    return NextResponse.json({ error: "Failed to generate email" }, { status: 500 });
  }
}
