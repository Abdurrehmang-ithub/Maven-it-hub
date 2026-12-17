async function run() {
  const searchStr = "Lahore, Pakistan";
  const geocodeRes = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchStr)}&format=json&limit=1`, {
    headers: { 'User-Agent': 'MavenLeadManager/1.0' }
  });
  const geocodeData = await geocodeRes.json();
  console.log("Geocode:", geocodeData);
  
  if (geocodeData.length > 0) {
    const lat = parseFloat(geocodeData[0].lat);
    const lon = parseFloat(geocodeData[0].lon);
    const ql = `[out:json][timeout:90];(node["amenity"="hospital"](around:5000,${lat},${lon});way["amenity"="hospital"](around:5000,${lat},${lon});relation["amenity"="hospital"](around:5000,${lat},${lon}););out center;`;
    
    console.log("QL:", ql);
    const res = await fetch(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(ql)}`, {
      headers: { 'User-Agent': 'MavenLeadManager/1.0' }
    });
    console.log("Overpass Status:", res.status);
    const text = await res.text();
    if (res.ok) {
       const data = JSON.parse(text);
       console.log("Overpass Elements:", data.elements?.length || 0);
       if (data.elements?.length > 0) {
         console.log("Sample:", data.elements[0].tags);
       }
    } else {
       console.log("Error response:", text.substring(0, 200));
    }
  }
}
run();
