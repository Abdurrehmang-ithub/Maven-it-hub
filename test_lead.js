async function run() {
  const lead = {
    businessName: "Test Dental",
    category: "dentist",
    country: "PK",
    province: "PB",
    city: "Jhang",
    area: "",
    address: "123 Main St",
    phone: "555-0100",
    website: "https://example.com",
    email: null,
    opportunityScore: 85,
    status: "New",
    source: "OpenStreetMap",
    lat: 31.0,
    lon: 72.0
  };
  const res = await fetch("http://localhost:3000/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead)
  });
  console.log("Status:", res.status);
  const data = await res.json();
  console.log("Response:", data);
}
run();
