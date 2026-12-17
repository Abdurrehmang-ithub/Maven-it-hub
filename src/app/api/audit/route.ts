import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { lead } = data;

    // Simulate AI generation time
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate a contextual mockup audit based on the lead
    const industry = lead.category || "Business";
    const name = lead.businessName || "the business";
    
    let strengths = ["Established physical presence", "Listed in local directories"];
    let weaknesses = ["Inconsistent branding across channels", "No dedicated lead generation funnel"];
    
    if (!lead.website) {
       weaknesses.push("Missing a professional website");
       weaknesses.push("Low discoverability for organic searches");
    } else {
       strengths.push("Has a baseline website");
       weaknesses.push("Website lacks high-converting landing pages");
    }

    if (!lead.phone) {
       weaknesses.push("No direct contact number listed online");
    } else {
       strengths.push("Contact number is publicly available");
    }

    const auditReport = {
      score: lead.opportunityScore,
      summary: `Maven AI has analyzed the digital footprint of ${name}. Based on our analysis of the ${industry} sector in ${lead.city}, there is a significant opportunity to capture more local market share.`,
      strengths,
      weaknesses,
      competitorAnalysis: `Local competitors in ${lead.area || lead.city} are heavily investing in digital presence. ${name} is currently losing an estimated 15-25% of potential local search traffic to top-ranking competitors.`,
      proposedSolution: `1. Launch a high-conversion landing page tailored for ${industry} clients.\n2. Claim and fully optimize Google Business Profile.\n3. Setup an automated CRM pipeline to capture inbound inquiries instantly.`,
      pricingEstimate: "$500 - $1,200 setup / $200 monthly retainer"
    };

    return NextResponse.json({ success: true, audit: auditReport }, { status: 200 });
  } catch (error) {
    console.error("Audit generation error:", error);
    return NextResponse.json({ error: "Failed to generate audit" }, { status: 500 });
  }
}
