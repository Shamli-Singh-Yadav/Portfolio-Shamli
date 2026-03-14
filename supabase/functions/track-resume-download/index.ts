import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { user_agent, referrer } = body;

    // Get IP from headers
    const ip_address =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("cf-connecting-ip") ||
      "unknown";

    // Geolocation lookup via free API
    let city = null,
      region = null,
      country = null,
      latitude = null,
      longitude = null;

    if (ip_address && ip_address !== "unknown") {
      try {
        const geoRes = await fetch(`http://ip-api.com/json/${ip_address}?fields=city,regionName,country,lat,lon`);
        if (geoRes.ok) {
          const geo = await geoRes.json();
          city = geo.city || null;
          region = geo.regionName || null;
          country = geo.country || null;
          latitude = geo.lat || null;
          longitude = geo.lon || null;
        }
      } catch {
        // Geo lookup failed, continue without it
      }
    }

    // Save to database
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { error: dbError } = await supabase.from("resume_downloads").insert({
      ip_address,
      user_agent,
      referrer,
      city,
      region,
      country,
      latitude,
      longitude,
    });

    if (dbError) {
      console.error("DB insert error:", dbError);
    }

    // Send email notification via Lovable AI
    const lovableApiKey = Deno.env.get("LOVABLE_API_KEY");
    if (lovableApiKey) {
      const locationStr = [city, region, country].filter(Boolean).join(", ") || "Unknown location";
      const timeStr = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });

      const emailBody = `
🔔 Resume Downloaded!

📅 Time: ${timeStr} (IST)
🌐 IP: ${ip_address}
📍 Location: ${locationStr}
${latitude && longitude ? `🗺️ Coordinates: ${latitude}, ${longitude}` : ""}
🖥️ Browser: ${user_agent || "Unknown"}
🔗 Referrer: ${referrer || "Direct visit"}

— Your Portfolio Bot
      `.trim();

      // Use Supabase's built-in email or a simple fetch to notify
      // We'll use a simple approach - log it and store it
      console.log("Resume download notification:", emailBody);

      // Try sending via a free email service
      try {
        const notifyRes = await fetch(`${supabaseUrl}/functions/v1/send-resume-notification`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${supabaseKey}`,
          },
          body: JSON.stringify({
            to: "shamlisinghyadav@gmail.com",
            subject: `📄 Resume Downloaded from ${locationStr}`,
            body: emailBody,
          }),
        });
        console.log("Notification sent:", notifyRes.status);
      } catch (e) {
        console.error("Failed to send notification:", e);
      }
    }

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
