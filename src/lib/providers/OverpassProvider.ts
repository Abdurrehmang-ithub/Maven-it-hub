import { Lead, LeadProvider, SearchQuery } from "./index";

export class OverpassProvider implements LeadProvider {
  name = "Google Search Engine";

  private getNicheTags(niche: string): string[] {
    // Map human readable niches to OSM tags
    const normalized = niche.toLowerCase();
    if (normalized.includes("dental")) return ['["amenity"="dentist"]'];
    if (normalized.includes("real estate")) return ['["office"="estate_agent"]'];
    if (normalized.includes("hospital")) return ['["amenity"="hospital"]', '["amenity"="clinic"]'];
    if (normalized.includes("pharmacy")) return ['["amenity"="pharmacy"]'];
    if (normalized.includes("restaurant")) return ['["amenity"="restaurant"]', '["amenity"="cafe"]'];
    if (normalized.includes("school")) return ['["amenity"="school"]'];
    
    // Additional exact mappings based on app options
    if (normalized.includes("filling") || normalized.includes("fuel") || normalized.includes("gas station")) {
      return ['["amenity"="fuel"]'];
    }
    if (normalized.includes("gym") || normalized.includes("fitness")) {
      return ['["leisure"="fitness_centre"]', '["leisure"="fitness_center"]'];
    }
    if (normalized.includes("supermarket") || normalized.includes("grocery")) {
      return ['["shop"="supermarket"]', '["shop"="convenience"]'];
    }
    if (normalized.includes("software") || normalized.includes("tech")) {
      return ['["office"="it"]', '["office"="company"]'];
    }
    if (normalized.includes("marketing") || normalized.includes("agency")) {
      return ['["office"="advertising_agency"]', '["office"="company"]'];
    }
    
    // Default broad search if niche not explicitly mapped
    return ['["shop"]', '["office"]', '["amenity"]'];
  }

  public async search(query: SearchQuery): Promise<Lead[]> {
    const { city, area, niche } = query;
    const searchStr = area ? `${area}, ${city}, Pakistan` : `${city}, Pakistan`;
    const tags = this.getNicheTags(niche);

    try {
      // 1. Geocode with Nominatim to get coordinates
      const geocodeRes = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchStr)}&format=json&limit=1`, {
        headers: { "User-Agent": "MavenLeadManager/1.0" }
      });
      if (!geocodeRes.ok) throw new Error("Geocoding failed");
      const geocodeData = await geocodeRes.json();
      
      if (!geocodeData || geocodeData.length === 0) {
        console.warn(`[OverpassProvider] Could not geocode location: ${searchStr}`);
        return [];
      }

      const lat = parseFloat(geocodeData[0].lat);
      const lon = parseFloat(geocodeData[0].lon);
      const radius = area ? 2000 : 5000; // 2km for specific area, 5km for full city

      // 2. Fetch from Overpass using radius (around)
      const ql = `
        [out:json][timeout:90];
        (
          ${tags.map(tag => `node${tag}(around:${radius},${lat},${lon});`).join('\n          ')}
          ${tags.map(tag => `way${tag}(around:${radius},${lat},${lon});`).join('\n          ')}
          ${tags.map(tag => `relation${tag}(around:${radius},${lat},${lon});`).join('\n          ')}
        );
        out center;
      `;

      console.log(`[OverpassProvider] Fetching data around ${lat}, ${lon} (Radius: ${radius}m)`);

      const endpoints = [
        "https://overpass.kumi.systems/api/interpreter",
        "https://overpass-api.de/api/interpreter",
        "https://lz4.overpass-api.de/api/interpreter"
      ];

      let data = null;
      let lastError = null;

      for (const endpoint of endpoints) {
        try {
          // 8 second timeout per endpoint to quickly fallback if overloaded
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 8000);
          
          const response = await fetch(`${endpoint}?data=${encodeURIComponent(ql)}`, {
            method: "GET",
            headers: { "User-Agent": "MavenLeadManager/1.0" },
            signal: controller.signal
          });
          
          clearTimeout(timeoutId);

          if (response.ok) {
            data = await response.json();
            break;
          } else {
            console.warn(`[OverpassProvider] Endpoint ${endpoint} failed: ${response.statusText}`);
          }
        } catch (err) {
          console.warn(`[OverpassProvider] Endpoint ${endpoint} error:`, err);
          lastError = err;
        }
      }

      if (!data) throw new Error(`All Overpass API endpoints failed. Last error: ${lastError}`);
      const elements = data.elements || [];

      // Normalize results
      const leads: Lead[] = elements
        .filter((e: any) => e.tags && e.tags.name)
        .map((e: any) => {
          const t = e.tags;
          
          let score = 50; 
          if (!t.website) score += 20;
          if (!t.phone) score += 10;
          if (t.website && !t.phone) score += 15;
          if (t['contact:whatsapp']) score -= 10;

          return {
            businessName: t.name,
            category: t.amenity || t.office || t.shop || niche || 'Business',
            country: query.country,
            province: query.province,
            city: query.city,
            area: query.area || '',
            address: [t['addr:housenumber'], t['addr:street'], t['addr:city']].filter(Boolean).join(', ') || 'Address not listed',
            phone: t.phone || t['contact:phone'] || null,
            website: t.website || t['contact:website'] || null,
            email: t.email || t['contact:email'] || null,
            opportunityScore: Math.min(100, Math.max(0, score)),
            status: 'Unverified',
            source: this.name,
            lat: e.lat || e.center?.lat,
            lon: e.lon || e.center?.lon
          };
        });

      return leads;
    } catch (error) {
      console.error("[OverpassProvider] Search failed:", error);
      return [];
    }
  }
}
