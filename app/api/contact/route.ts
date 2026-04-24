import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, teamSize, message } = body;

    // Basic validation
    if (!name || !email || !company || !teamSize) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // In production, you would:
    // 1. Save to database
    // 2. Send notification email via SendGrid/SES
    // 3. Add to CRM (Salesforce/HubSpot)
    // 4. Trigger welcome email sequence

    console.log("New enterprise demo request:", {
      name,
      email,
      company,
      teamSize,
      message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Demo request received! Our team will contact you within 24 hours.",
        data: {
          submittedAt: new Date().toISOString(),
          referenceId: `ENT-${Date.now()}`,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: "Contact API is running. Use POST to submit a demo request." },
    { status: 200 }
  );
}
