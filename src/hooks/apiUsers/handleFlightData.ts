export default async function handleFlightData() {
  let previousUrl = "";

  navigation.addEventListener("currententrychange", async () => {
    const currentUrl = window.location.href;
    if (previousUrl === currentUrl || !currentUrl.includes("/flights/booking")) return;
    previousUrl = currentUrl;

    const tfsParameter = new URL(currentUrl).searchParams.get("tfs") ?? "";
    const decodedPayload = atob(tfsParameter.replace(/-/g, "+").replace(/_/g, "/"));
    const extractedFlights = Array.from(
      decodedPayload.matchAll(/[^\x20-\x7E]([A-Z0-9]{2}).[^\x20-\x7E](\d{1,4})(?!\d)/g),
      ([, airlineCode, flightNumber]) => `${airlineCode} ${flightNumber}`,
    );

    if (extractedFlights.length === 0) return;
    const carrierCode = new URLSearchParams({ carrierCode: extractedFlights[0].split(" ")[0] });

    const response = await fetch(
      `https://flightlens-server.vercel.app/api/getFlightData?${carrierCode}`,
    );

    if (!response.ok) return;
    const flightData = await response.json();

     

    console.log(flightData);
  });
}
