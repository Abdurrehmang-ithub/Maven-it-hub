async function run() {
  const niches = ['Dental Clinics', 'Hospitals', 'Restaurants', 'Pharmacies'];
  for (const niche of niches) {
    const res = await fetch('http://localhost:3000/api/search', { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({country: 'PK', province: 'PB', city: 'Lahore', niche}) 
    });
    const data = await res.json();
    console.log(`Niche: ${niche}, Leads found: ${data.leads?.length}`);
  }
}
run();
