export async function GET(request: Request) {
  const origin = request.headers.get("Origin") ?? "";

  const allowedOrigins = [
    "chrome-extension://cckffocoeboblonngggpdeapbpkfleog",
    "http://localhost:5173",
    "https://www.google.com",
  ];

  const headers = {
    "Access-Control-Allow-Origin": allowedOrigins.includes(origin ?? "") ? origin : "",
    Vary: "Origin",
  };

  try {
    const { searchParams } = new URL(request.url);

    const endDate = new Date();
    const startDate = new Date(endDate);
    startDate.setDate(endDate.getDate() - 30);
    const dateRange = `${startDate.toISOString().split("T")[0]}/${endDate.toISOString().split("T")[0]}`;

    const params = new URLSearchParams({
      CarrierCode: searchParams.get("CarrierCode") ?? "",
      DepartureDateTime: dateRange,
      CodeType: "IATA",
      Content: "Status",
      version: "v2",
    });

    const flights: unknown[] = [];

    let nextUrl = `https://api.oag.com/flight-instances/?${params}`;

    for (let requestCount = 0; requestCount < 33 && nextUrl; requestCount++) {
      const response = await fetch(nextUrl, {
        headers: {
          "Subscription-Key": process.env.OAG_KEY ?? "",
        },
      });
    }

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
      headers: headers,
    });
  } catch (error) {
    return Response.json({ error: error }, { status: 500, headers: headers });
  }
}
