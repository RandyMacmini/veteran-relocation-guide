const cities = [
    {
        name: "San Antonio",
        state: "Texas",
        rank: 1,
        rating: "excellent",
        base: "Joint Base San Antonio",
        branch: ["Army", "Air Force"],
        distance: "10-30 min",
        size: "large",
        cost: "low",
        climate: "hot-dry",
        homePrice: "$240K-$360K",
        safety: "Mixed (research needed)",
        healthcare: "World-class (BAMC, Audie Murphy VA)",
        taxSavings: "$3,500-$5,500+",
        highlights: [
            "Zero property tax, no cap",
            "No state income tax",
            "Largest veteran community in nation",
            "World-class military & VA hospitals",
            "Very affordable major metro"
        ],
        pros: [
            "Unbeatable tax benefits (zero property + no income tax)",
            "Brooke Army Medical Center (one of largest military hospitals)",
            "Top-rated Audie Murphy VA hospital",
            "Strongest veteran community ('Military City USA')",
            "Excellent cost of living for major metro",
            "Strong job market (healthcare, military, tech)",
            "Rich culture, excellent food scene"
        ],
        cons: [
            "Hot summers (95-100°F common)",
            "Crime varies by neighborhood (research required)",
            "Very car-dependent (urban sprawl)",
            "Drought cycles and water restrictions",
            "Growing traffic congestion"
        ],
        bestFor: "Veterans wanting strongest overall package of affordability, healthcare, community, and tax benefits. Consistently ranked #1-2 for military retirees."
    },
    {
        name: "Virginia Beach",
        state: "Virginia",
        rank: 2,
        rating: "excellent",
        base: "NAS Oceana, Little Creek",
        branch: ["Navy"],
        distance: "10-25 min",
        size: "large",
        cost: "moderate",
        climate: "four-seasons",
        homePrice: "$310K-$480K",
        safety: "Very Safe",
        healthcare: "Excellent (Naval hospital, Hampton VA)",
        taxSavings: "$4,000-$6,500+",
        highlights: [
            "One of safest large cities",
            "Beach lifestyle",
            "Massive Navy community",
            "Zero property tax, no cap",
            "Excellent healthcare"
        ],
        pros: [
            "One of safest large cities in America",
            "Beautiful beach access and oceanfront lifestyle",
            "Massive Navy veteran community (100,000+ active duty in region)",
            "Naval Medical Center Portsmouth + Hampton VA",
            "Zero property tax with no value cap",
            "Four distinct seasons with mild winters",
            "Strong job market (military, healthcare, tourism)"
        ],
        cons: [
            "Rising housing costs",
            "Hampton Roads tunnel traffic",
            "Moderate hurricane risk (coastal)",
            "Tourist congestion in summer",
            "High humidity in summer"
        ],
        bestFor: "Navy veterans wanting beach lifestyle, top-tier safety, massive veteran community, excellent healthcare. Highly recommended - consistently top-ranked."
    },
    {
        name: "Tampa",
        state: "Florida",
        rank: 3,
        rating: "excellent",
        base: "MacDill AFB",
        branch: ["Air Force"],
        distance: "15-25 min",
        size: "large",
        cost: "moderate",
        climate: "hot-humid",
        homePrice: "$320K-$480K",
        safety: "Mixed (research needed)",
        healthcare: "Excellent (Haley VA - top-rated)",
        taxSavings: "$4,000-$6,000+",
        highlights: [
            "One of nation's best VA hospitals",
            "Zero property tax, no cap",
            "No state income tax",
            "Major metro amenities",
            "Warm winters"
        ],
        pros: [
            "James A. Haley VA Medical Center (one of nation's best)",
            "Zero property tax with no value cap",
            "No state income tax (double tax benefit)",
            "Major city amenities, culture, sports",
            "Warm winters (no heating costs)",
            "MacDill houses CENTCOM and SOCOM",
            "Growing job market"
        ],
        cons: [
            "Very hot, humid summers",
            "Hurricane risk and rising insurance costs",
            "Rising housing costs post-pandemic",
            "Traffic congestion",
            "Urban sprawl (car-dependent)",
            "High summer humidity challenging"
        ],
        bestFor: "Veterans wanting top-tier VA healthcare, major metro lifestyle, warm climate, strong tax benefits. Excellent for those who can handle heat/humidity."
    },
    {
        name: "Tacoma",
        state: "Washington",
        rank: 4,
        rating: "excellent",
        base: "Joint Base Lewis-McChord",
        branch: ["Army", "Air Force"],
        distance: "10-25 min",
        size: "large",
        cost: "high",
        climate: "mild",
        homePrice: "$380K-$550K",
        safety: "Mixed (research needed)",
        healthcare: "Excellent (Madigan, VA American Lake)",
        taxSavings: "$5,000-$7,500+",
        highlights: [
            "Mild year-round temperatures",
            "No state income tax",
            "Massive JBLM community",
            "Madigan Army Medical Center",
            "Zero property tax, no cap"
        ],
        pros: [
            "Mild temperatures year-round (never extreme heat/cold)",
            "Zero property tax with no cap (huge savings on expensive homes)",
            "No state income tax",
            "Madigan Army Medical Center on base",
            "Excellent VA hospital (American Lake)",
            "Massive Army/Air Force community",
            "Outdoor recreation (mountains, Puget Sound)",
            "Seattle access (35 miles)"
        ],
        cons: [
            "Constant rain/drizzle/gray (can affect mood - SAD)",
            "Expensive housing",
            "Crime varies significantly by area",
            "Traffic to Seattle",
            "High overall cost of living",
            "Mold concerns due to humidity",
            "Wildfire smoke increasing"
        ],
        bestFor: "Veterans who can handle gray/rainy climate, value mild temperatures year-round, want zero property tax savings on expensive homes, prefer outdoor recreation, and seek strong Army/Air Force community."
    },
    {
        name: "Pensacola",
        state: "Florida",
        rank: 5,
        rating: "excellent",
        base: "NAS Pensacola",
        branch: ["Navy"],
        distance: "10-20 min",
        size: "mid",
        cost: "low",
        climate: "hot-humid",
        homePrice: "$240K-$360K",
        safety: "Generally Safe",
        healthcare: "Good (Naval hospital, VA clinic)",
        taxSavings: "$3,000-$4,500+",
        highlights: [
            "Very affordable beaches",
            "Best beaches in Florida",
            "Strong Navy aviation culture",
            "Zero property tax, no cap",
            "No state income tax"
        ],
        pros: [
            "Very affordable coastal living",
            "Beautiful white-sand beaches (best in Florida)",
            "Strong Navy aviation community (Cradle of Naval Aviation)",
            "Zero property tax with no cap",
            "No state income tax",
            "Naval Hospital Pensacola on base",
            "Blue Angels based here",
            "Small-city feel with amenities"
        ],
        cons: [
            "High hurricane risk (Gulf Coast)",
            "Full VA hospital requires 60-mile drive to Biloxi",
            "More remote (2+ hours to major city)",
            "Very hot, humid summers",
            "Heavy rainfall (65 inches annually)"
        ],
        bestFor: "Veterans who love beach lifestyle, want Navy aviation community, prefer smaller city, prioritize affordability and zero property tax, and can prepare for hurricane season."
    },
    {
        name: "El Paso",
        state: "Texas",
        rank: 6,
        rating: "excellent",
        base: "Fort Bliss",
        branch: ["Army"],
        distance: "5-30 min",
        size: "large",
        cost: "low",
        climate: "hot-dry",
        homePrice: "$190K-$290K",
        safety: "Very Safe",
        healthcare: "Good (Army hospital, VA)",
        taxSavings: "$2,500-$4,000+",
        highlights: [
            "One of safest large cities",
            "Very affordable",
            "Dry desert climate",
            "Zero property tax, no cap",
            "No state income tax"
        ],
        pros: [
            "Very affordable major city",
            "One of safest large cities in America (despite border location)",
            "Zero property tax with no cap",
            "No state income tax",
            "Dry desert climate (low humidity)",
            "William Beaumont Army Medical Center",
            "VA El Paso Healthcare System",
            "Strong Army community (Fort Bliss)",
            "Bilingual community (Spanish/English)"
        ],
        cons: [
            "Very hot summers (desert heat, 100°F+ common)",
            "Remote location (nearest major city 4+ hours)",
            "Limited job market outside military/government",
            "Border city concerns for some (though very safe)",
            "Occasional dust storms"
        ],
        bestFor: "Veterans wanting extreme affordability in large city, zero property tax, dry desert climate, low crime, don't mind remote location, and appreciate bilingual border culture."
    },
    {
        name: "Huntsville",
        state: "Alabama",
        rank: 7,
        rating: "very-good",
        base: "Redstone Arsenal",
        branch: ["Army"],
        distance: "10-15 min",
        size: "mid",
        cost: "low",
        climate: "hot-humid",
        homePrice: "$220K-$320K",
        safety: "Generally Safe",
        healthcare: "Excellent (local hospital, VA clinic)",
        taxSavings: "$3,000-$5,000+",
        highlights: [
            "Strong STEM job market",
            "Zero property tax, no cap",
            "Modern, growing city",
            "Direct Arsenal access",
            "Below average cost"
        ],
        pros: [
            "Zero property tax on any value home",
            "Strong STEM job market (NASA, defense contractors)",
            "Excellent schools in Madison/South Huntsville",
            "Direct commissary/exchange access",
            "Growing, modern city with urban amenities",
            "Below average cost of living",
            "Huntsville Hospital Level II trauma center"
        ],
        cons: [
            "Hot, humid summers (90+ days above 85°F)",
            "Moderate tornado risk (April-May)",
            "Full VA hospital requires 90-minute drive to Birmingham",
            "Some areas have limited walkability"
        ],
        bestFor: "Veterans wanting zero property tax, strong job opportunities in tech/defense, don't mind heat and humidity, and value access to commissary and modern amenities."
    },
    {
        name: "Fort Walton Beach",
        state: "Florida",
        rank: 8,
        rating: "excellent",
        base: "Eglin AFB, Hurlburt Field",
        branch: ["Air Force"],
        distance: "10-20 min",
        size: "mid",
        cost: "moderate",
        climate: "hot-humid",
        homePrice: "$280K-$420K",
        safety: "Very Safe",
        healthcare: "Good (Eglin hospital)",
        taxSavings: "$3,500-$5,500+",
        highlights: [
            "Extremely safe (Niceville)",
            "Beautiful emerald coast beaches",
            "Strong Air Force/SOF community",
            "Zero property tax, no cap",
            "No state income tax"
        ],
        pros: [
            "Very safe (Niceville consistently ranked safest in Florida)",
            "Beautiful beaches (emerald coast)",
            "Strong Air Force and Special Operations community",
            "Zero property tax with no cap",
            "No state income tax",
            "Eglin AFB Hospital and base amenities",
            "Excellent schools in Niceville",
            "Family-friendly military community"
        ],
        cons: [
            "Higher cost than Pensacola",
            "Hurricane risk",
            "Full VA hospital 100 miles away",
            "Tourist congestion in summer",
            "Limited big-city amenities"
        ],
        bestFor: "Veterans prioritizing safety, beach lifestyle, strong Air Force/SOF community, zero property tax, and family-friendly environment. Niceville consistently top-ranked."
    },
    {
        name: "Jacksonville",
        state: "Florida",
        rank: 10,
        rating: "very-good",
        base: "NAS Jacksonville, Mayport",
        branch: ["Navy"],
        distance: "10-40 min",
        size: "large",
        cost: "low",
        climate: "hot-humid",
        homePrice: "$280K-$400K",
        safety: "Mixed (research needed)",
        healthcare: "Excellent (Mayo Clinic, Naval hospital, VA)",
        taxSavings: "$3,500-$5,000+",
        highlights: [
            "Mayo Clinic access",
            "Zero property tax, no cap",
            "No state income tax",
            "Large Navy community",
            "More affordable than Tampa"
        ],
        pros: [
            "Zero property tax with no cap",
            "No state income tax",
            "Affordable major metro",
            "Mayo Clinic Jacksonville (world-class)",
            "Naval Hospital Jacksonville + VA",
            "Large Navy community",
            "Atlantic beach access",
            "Slightly more distinct seasons"
        ],
        cons: [
            "Large, sprawling city",
            "Mixed crime rates by area",
            "Hot, humid summers",
            "Coastal hurricane risk",
            "Traffic in growing areas"
        ],
        bestFor: "Veterans wanting major metro with affordability, world-class Mayo Clinic access, Navy community, Atlantic beaches. Large sprawling city requires research."
    },
    {
        name: "Killeen",
        state: "Texas",
        rank: 11,
        rating: "good",
        base: "Fort Cavazos (Fort Hood)",
        branch: ["Army"],
        distance: "5-15 min",
        size: "mid",
        cost: "low",
        climate: "hot-dry",
        homePrice: "$180K-$280K",
        safety: "Mixed (Harker Heights safer)",
        healthcare: "Good (Army hospital, VA clinic)",
        taxSavings: "$2,500-$4,000+",
        highlights: [
            "Extremely affordable",
            "One of largest Army bases",
            "Zero property tax, no cap",
            "No state income tax",
            "Direct Army hospital access"
        ],
        pros: [
            "Very affordable",
            "Zero property tax with no cap",
            "No state income tax",
            "Direct access to large Army hospital (Darnall)",
            "Massive Army community (Fort Cavazos is one of largest bases)",
            "Commissary/exchange access",
            "VA services nearby (Temple, 20 miles)"
        ],
        cons: [
            "Higher crime in Killeen proper",
            "Military town with transient feel",
            "Hot summers",
            "Limited cultural amenities",
            "Some areas feel congested/rundown"
        ],
        bestFor: "Veterans prioritizing extreme affordability and direct base access, comfortable with military town environment, willing to research safe neighborhoods (or choose Harker Heights)."
    },
    {
        name: "Tucson",
        state: "Arizona",
        rank: 12,
        rating: "very-good",
        base: "Davis-Monthan AFB",
        branch: ["Air Force"],
        distance: "10-20 min",
        size: "large",
        cost: "moderate",
        climate: "hot-dry",
        homePrice: "$280K-$420K",
        safety: "Mixed (research needed)",
        healthcare: "Excellent (Tucson VA, major hospitals)",
        taxSavings: "$3,000-$5,000+",
        highlights: [
            "Dry climate excellent for health",
            "Zero property tax, no cap",
            "Full VA Medical Center",
            "Pleasant winter weather",
            "Major city amenities"
        ],
        pros: [
            "Zero property tax with no cap",
            "Dry climate excellent for respiratory/joint conditions",
            "Pleasant winter weather (average 65°F)",
            "Tucson VA Medical Center (comprehensive)",
            "Direct base access for commissary/exchange",
            "Outdoor recreation (hiking, desert activities)",
            "Major city amenities without extreme costs"
        ],
        cons: [
            "Dangerously hot summers (100-110°F for months)",
            "Rising housing costs",
            "Higher crime in certain areas (research required)",
            "Car-dependent (limited walkability)",
            "Increasing wildfire smoke risk in summer"
        ],
        bestFor: "Veterans who love desert climate, don't mind extreme heat, want dry air for health conditions, prefer direct base access, and value big-city medical care with zero property tax."
    },
    {
        name: "Corpus Christi",
        state: "Texas",
        rank: 13,
        rating: "good",
        base: "NAS Corpus Christi",
        branch: ["Navy"],
        distance: "10-20 min",
        size: "mid",
        cost: "low",
        climate: "hot-humid",
        homePrice: "$210K-$320K",
        safety: "Mixed (research needed)",
        healthcare: "Good (Naval hospital, VA)",
        taxSavings: "$2,800-$4,500+",
        highlights: [
            "Affordable coastal city",
            "Zero property tax, no cap",
            "No state income tax",
            "Bay and beach access",
            "Naval aviation training hub"
        ],
        pros: [
            "Affordable coastal Texas living",
            "Zero property tax with no cap",
            "No state income tax",
            "Bay and beach access",
            "Naval Hospital Corpus Christi",
            "VA Texas Valley Coastal Bend Healthcare System",
            "Good-sized Navy retiree community",
            "Fishing and water recreation"
        ],
        cons: [
            "Hurricane risk",
            "Higher crime in some areas",
            "Hot, humid summers",
            "Limited big-city amenities",
            "Somewhat isolated (3 hours to major city)"
        ],
        bestFor: "Veterans wanting affordable coastal Texas living, bay/beach access, zero property tax, naval aviation community, and relaxed pace. Good for fishing/water recreation enthusiasts."
    },
    {
        name: "Newport News",
        state: "Virginia",
        rank: 14,
        rating: "very-good",
        base: "Joint Base Langley-Eustis",
        branch: ["Air Force", "Army"],
        distance: "10-20 min",
        size: "mid",
        cost: "moderate",
        climate: "four-seasons",
        homePrice: "$240K-$380K",
        safety: "Mixed (research needed)",
        healthcare: "Excellent (Naval hospital, Hampton VA)",
        taxSavings: "$3,200-$5,000+",
        highlights: [
            "More affordable than VA Beach",
            "Zero property tax, no cap",
            "Full VA hospital in Hampton",
            "Direct base access",
            "Four distinct seasons"
        ],
        pros: [
            "Zero property tax with no cap",
            "More affordable than Virginia Beach",
            "Direct base access (commissary/exchange)",
            "Hampton VA Medical Center (major facility) in-city",
            "Naval Medical Center Portsmouth nearby",
            "Joint Base Langley medical clinic",
            "Four distinct seasons",
            "Waterfront access (James River)"
        ],
        cons: [
            "Higher crime in some areas (research required)",
            "Hampton Roads tunnel traffic",
            "Hurricane risk",
            "Some areas have aging infrastructure"
        ],
        bestFor: "Veterans wanting Hampton Roads benefits (zero property tax, naval presence, VA hospital) at lower cost than Virginia Beach, willing to research safe neighborhoods."
    },
    {
        name: "Bremerton",
        state: "Washington",
        rank: 15,
        rating: "good",
        base: "Naval Base Kitsap",
        branch: ["Navy"],
        distance: "5-20 min",
        size: "mid",
        cost: "moderate",
        climate: "mild",
        homePrice: "$350K-$500K",
        safety: "Mixed (Silverdale safer)",
        healthcare: "Good (Naval hospital, VA clinic)",
        taxSavings: "$4,500-$6,500+",
        highlights: [
            "Navy submarine community",
            "Zero property tax, no cap",
            "No state income tax",
            "Puget Sound waterfront",
            "Less rain than Seattle"
        ],
        pros: [
            "Zero property tax with no cap",
            "No state income tax",
            "More affordable than Seattle",
            "Naval Hospital Bremerton",
            "Strong Navy/submarine community",
            "Puget Sound waterfront",
            "Ferry access to Seattle (60 minutes)",
            "Mild climate, less rain than Seattle"
        ],
        cons: [
            "Bremerton downtown has aging infrastructure",
            "Crime in downtown Bremerton (Silverdale safer)",
            "Ferry-dependent for Seattle access (or long drive)",
            "Gray/overcast frequent",
            "Limited big-city amenities locally",
            "VA full services require travel"
        ],
        bestFor: "Veterans wanting Navy submarine community, zero property tax, waterfront Pacific Northwest lifestyle, can handle gray weather, prefer more affordable than Seattle."
    },
    {
        name: "Albuquerque",
        state: "New Mexico",
        rank: 16,
        rating: "good",
        base: "Kirtland AFB",
        branch: ["Air Force"],
        distance: "10-25 min",
        size: "large",
        cost: "low",
        climate: "hot-dry",
        homePrice: "$240K-$380K",
        safety: "Mixed to concerning",
        healthcare: "Good (VA, UNM hospital)",
        taxSavings: "$3,000-$5,000+",
        highlights: [
            "310+ sunny days annually",
            "Dry climate excellent for health",
            "Zero property tax, no cap",
            "Affordable for size",
            "Full VA Medical Center"
        ],
        pros: [
            "Zero property tax with no cap",
            "Affordable for size",
            "310+ sunny days annually",
            "Dry climate (excellent for respiratory/joints)",
            "Raymond G. Murphy VA Medical Center",
            "UNM Hospital (Level I trauma center)",
            "Direct base access",
            "Unique Southwestern culture",
            "High elevation moderates heat"
        ],
        cons: [
            "Higher crime, especially property crime/auto theft",
            "Some areas feel economically depressed",
            "Cold winter nights",
            "Limited job market outside government/healthcare",
            "Educational system challenges"
        ],
        bestFor: "Veterans prioritizing zero property tax, low cost, dry sunny climate, don't mind higher crime risk (with careful neighborhood selection), want Southwestern culture."
    },
    {
        name: "Spokane",
        state: "Washington",
        rank: 17,
        rating: "good",
        base: "Fairchild AFB",
        branch: ["Air Force"],
        distance: "10-20 min",
        size: "mid",
        cost: "moderate",
        climate: "four-seasons",
        homePrice: "$280K-$420K",
        safety: "Mixed (research needed)",
        healthcare: "Good (VA, local hospitals)",
        taxSavings: "$3,500-$5,500+",
        highlights: [
            "Four distinct seasons",
            "Zero property tax, no cap",
            "No state income tax",
            "More sunshine than Western WA",
            "Full VA Medical Center"
        ],
        pros: [
            "Zero property tax with no cap",
            "No state income tax",
            "Affordable for Washington",
            "Four distinct seasons",
            "More sunshine than Western Washington",
            "Direct Air Force base access",
            "Mann-Grandstaff VA Medical Center",
            "Outdoor recreation (skiing, lakes)",
            "Dry climate"
        ],
        cons: [
            "Cold, snowy winters (45 inches snow)",
            "Higher crime in certain areas",
            "Remote from major metros (5 hours to Seattle)",
            "Drug issues in some neighborhoods",
            "Wildfire smoke increasing concern"
        ],
        bestFor: "Veterans wanting four seasons with snow, zero property tax, more affordable Washington living, dry climate, direct base access, don't mind cold winters."
    },
    {
        name: "Montgomery",
        state: "Alabama",
        rank: 18,
        rating: "good",
        base: "Maxwell AFB",
        branch: ["Air Force"],
        distance: "10-15 min",
        size: "mid",
        cost: "low",
        climate: "hot-humid",
        homePrice: "$180K-$280K",
        safety: "Mixed (research needed)",
        healthcare: "Good (Full VA in-city - major advantage)",
        taxSavings: "$2,500-$4,000+",
        highlights: [
            "Full VA Medical Center in-city",
            "Zero property tax, no cap",
            "Very affordable",
            "State capital",
            "Direct base access"
        ],
        pros: [
            "Zero property tax with no cap",
            "Montgomery VA Medical Center in-city (huge advantage)",
            "Very affordable (below average COL)",
            "State capital with government employment opportunities",
            "Direct commissary/exchange access via Maxwell",
            "Rich civil rights history and cultural sites",
            "Maxwell AFB clinic for retirees"
        ],
        cons: [
            "High crime in certain neighborhoods (research required)",
            "Hot, humid summers",
            "City infrastructure aging in some areas",
            "Lower ranking schools compared to suburbs",
            "East Montgomery/Prattville safer"
        ],
        bestFor: "Veterans wanting full VA hospital access locally, don't mind researching safe neighborhoods, prefer mid-size city with capital-city amenities and direct base access."
    },
    {
        name: "Sierra Vista",
        state: "Arizona",
        rank: 19,
        rating: "good",
        base: "Fort Huachuca",
        branch: ["Army"],
        distance: "5-15 min",
        size: "small",
        cost: "low",
        climate: "hot-dry",
        homePrice: "$220K-$310K",
        safety: "Generally Safe",
        healthcare: "Good (Army hospital, VA clinic)",
        taxSavings: "$3,000-$4,500+",
        highlights: [
            "Cooler than Phoenix/Tucson",
            "Zero property tax, no cap",
            "Direct Army hospital access",
            "Small-town safety",
            "Affordable"
        ],
        pros: [
            "Zero property tax with no cap",
            "Affordable compared to metro areas",
            "Cooler summers than low desert (elevation advantage)",
            "Raymond W. Bliss Army Health Center on Fort Huachuca",
            "Low crime, family-friendly",
            "Strong Army intelligence community",
            "Proximity to Mexico border (Nogales 30 minutes)",
            "Small-town feel with base amenities"
        ],
        cons: [
            "Small town with limited urban amenities",
            "Specialty healthcare requires Tucson (75 miles)",
            "Remote location (2+ hours to major city)",
            "Limited job market outside military/government",
            "Border town concerns for some"
        ],
        bestFor: "Veterans wanting affordable living, direct base access, small-town safety, don't mind driving for specialty care, and prefer cooler high-desert climate."
    },
    {
        name: "Lakeland",
        state: "Florida",
        rank: 20,
        rating: "good",
        base: "MacDill AFB (Tampa)",
        branch: ["Air Force"],
        distance: "35-45 min",
        size: "mid",
        cost: "low",
        climate: "hot-humid",
        homePrice: "$240K-$350K",
        safety: "Mixed (research needed)",
        healthcare: "Good (between Tampa/Orlando VAs)",
        taxSavings: "$3,000-$4,500+",
        highlights: [
            "More affordable than Tampa",
            "Zero property tax, no cap",
            "No state income tax",
            "Central Florida location",
            "Between two major metros"
        ],
        pros: [
            "Zero property tax with no cap",
            "No state income tax",
            "Affordable (less than Tampa/Orlando)",
            "Central Florida location (beaches 90 minutes)",
            "Access to two major metro areas (Tampa/Orlando)",
            "Less hurricane vulnerable (inland)",
            "Lakeland Regional Health major medical center"
        ],
        cons: [
            "Not directly adjacent to base (35+ min drive)",
            "Crime varies by neighborhood",
            "Hot, humid summers",
            "Limited veteran-specific community",
            "Requires driving for base amenities"
        ],
        bestFor: "Veterans prioritizing affordability in central Florida location, willing to drive 35-45 minutes to base services, want access to both Tampa and Orlando metros."
    }
];

// Populate state filter
const states = [...new Set(cities.map(c => c.state))].sort();
const stateFilter = document.getElementById('stateFilter');
states.forEach(state => {
    const option = document.createElement('option');
    option.value = state;
    option.textContent = state;
    stateFilter.appendChild(option);
});

function renderCities(citiesToRender) {
    const grid = document.getElementById('cityGrid');
    const resultsCount = document.getElementById('resultsCount');
    
    if (citiesToRender.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <h3>No cities match your filters</h3>
                <p>Try adjusting your search criteria or resetting filters</p>
            </div>
        `;
        resultsCount.textContent = 'No cities found';
        return;
    }

    resultsCount.textContent = `Showing ${citiesToRender.length} ${citiesToRender.length === 1 ? 'city' : 'cities'}`;
    
    grid.innerHTML = citiesToRender.map(city => `
        <div class="city-card" onclick="showCityDetails(${city.rank})">
            <div class="city-header">
                <div class="city-title">
                    <h3>${city.name}</h3>
                    <div class="city-state">${city.state}</div>
                </div>
                <div class="rating-badge ${city.rating}">
                    ${city.rating === 'excellent' ? '⭐⭐⭐⭐⭐' : city.rating === 'very-good' ? '⭐⭐⭐⭐' : '⭐⭐⭐'}
                </div>
            </div>
            
            <div class="city-meta">
                <span class="meta-tag">🎖️ ${city.base}</span>
                <span class="meta-tag">💰 ${city.homePrice}</span>
                <span class="meta-tag">📍 ${city.distance}</span>
            </div>
            
            <div class="city-highlights">
                ${city.highlights.slice(0, 3).map(h => `
                    <div class="highlight-item">
                        <span class="highlight-icon">✓</span>
                        <span>${h}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function showCityDetails(rank) {
    const city = cities.find(c => c.rank === rank);
    if (!city) return;

    const modal = document.getElementById('cityModal');
    const header = document.getElementById('modalHeader');
    const body = document.getElementById('modalBody');

    header.innerHTML = `
        <h1>${city.name}, ${city.state}</h1>
        <p style="color: var(--color-text-muted); margin-top: 0.5rem;">
            Overall Rank: #${city.rank} | ${city.rating.replace('-', ' ').toUpperCase()}
        </p>
    `;

    body.innerHTML = `
        <div class="detail-section">
            <h3>📊 Quick Facts</h3>
            <div class="detail-grid">
                <div class="detail-item">
                    <h4>🎖️ Military Base</h4>
                    <p>${city.base}</p>
                    <p><small>${city.branch.join(', ')}</small></p>
                </div>
                <div class="detail-item">
                    <h4>📍 Distance to Base</h4>
                    <p>${city.distance}</p>
                </div>
                <div class="detail-item">
                    <h4>🏙️ City Size</h4>
                    <p>${city.size === 'large' ? 'Large Metro' : city.size === 'mid' ? 'Mid-Size City' : 'Small City'}</p>
                </div>
                <div class="detail-item">
                    <h4>💰 Home Prices</h4>
                    <p>${city.homePrice}</p>
                </div>
                <div class="detail-item">
                    <h4>💵 Property Tax Savings</h4>
                    <p>${city.taxSavings} annually</p>
                </div>
                <div class="detail-item">
                    <h4>🌡️ Climate</h4>
                    <p>${city.climate.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
                </div>
                <div class="detail-item">
                    <h4>🛡️ Safety</h4>
                    <p>${city.safety}</p>
                </div>
                <div class="detail-item">
                    <h4>🏥 Healthcare</h4>
                    <p>${city.healthcare}</p>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h3>🌟 Key Highlights</h3>
            <div style="background: var(--color-bg-tertiary); padding: 1.5rem; border-radius: 8px;">
                <ul style="list-style: none; padding: 0;">
                    ${city.highlights.map(h => `<li style="padding: 0.5rem 0; padding-left: 1.5rem; position: relative;">
                        <span style="position: absolute; left: 0; color: var(--color-accent);">✓</span>
                        ${h}
                    </li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="detail-section">
            <h3>⚖️ Pros & Cons</h3>
            <div class="pros-cons">
                <div class="pros">
                    <h4>✓ Pros</h4>
                    <ul>
                        ${city.pros.map(p => `<li>${p}</li>`).join('')}
                    </ul>
                </div>
                <div class="cons">
                    <h4>✗ Cons</h4>
                    <ul>
                        ${city.cons.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h3>👥 Best For</h3>
            <div style="background: var(--color-bg-tertiary); padding: 1.5rem; border-radius: 8px;">
                <p>${city.bestFor}</p>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function closeModal() {
    document.getElementById('cityModal').classList.remove('active');
}

function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const stateValue = document.getElementById('stateFilter').value;
    const costValue = document.getElementById('costFilter').value;
    const climateValue = document.getElementById('climateFilter').value;
    const sizeValue = document.getElementById('sizeFilter').value;
    
    const branchCheckboxes = ['army', 'airforce', 'navy', 'marines'];
    const selectedBranches = branchCheckboxes
        .filter(id => document.getElementById(id).checked)
        .map(id => document.getElementById(id).value);

    let filtered = cities.filter(city => {
        const matchesSearch = !searchTerm || 
            city.name.toLowerCase().includes(searchTerm) ||
            city.state.toLowerCase().includes(searchTerm) ||
            city.base.toLowerCase().includes(searchTerm);

        const matchesState = !stateValue || city.state === stateValue;
        const matchesCost = !costValue || city.cost === costValue;
        const matchesClimate = !climateValue || city.climate === climateValue;
        const matchesSize = !sizeValue || city.size === sizeValue;
        
        const matchesBranch = selectedBranches.length === 0 || 
            selectedBranches.some(branch => city.branch.includes(branch));

        return matchesSearch && matchesState && matchesCost && 
               matchesClimate && matchesSize && matchesBranch;
    });

    const sortValue = document.getElementById('sortSelect').value;
    switch(sortValue) {
        case 'rank':
            filtered.sort((a, b) => a.rank - b.rank);
            break;
        case 'cost':
            const costOrder = { 'low': 1, 'moderate': 2, 'high': 3 };
            filtered.sort((a, b) => costOrder[a.cost] - costOrder[b.cost]);
            break;
        case 'safety':
            const safetyOrder = { 'Very Safe': 1, 'Generally Safe': 2, 'Mixed (research needed)': 3, 'Mixed (Harker Heights safer)': 3, 'Mixed (Silverdale safer)': 3, 'Mixed to concerning': 4 };
            filtered.sort((a, b) => (safetyOrder[a.safety] || 3) - (safetyOrder[b.safety] || 3));
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    renderCities(filtered);
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('stateFilter').value = '';
    document.getElementById('costFilter').value = '';
    document.getElementById('climateFilter').value = '';
    document.getElementById('sizeFilter').value = '';
    document.getElementById('sortSelect').value = 'rank';
    
    ['army', 'airforce', 'navy', 'marines'].forEach(id => {
        document.getElementById(id).checked = false;
    });

    applyFilters();
}

// Event listeners
document.getElementById('searchInput').addEventListener('input', applyFilters);
document.getElementById('stateFilter').addEventListener('change', applyFilters);
document.getElementById('costFilter').addEventListener('change', applyFilters);
document.getElementById('climateFilter').addEventListener('change', applyFilters);
document.getElementById('sizeFilter').addEventListener('change', applyFilters);
document.getElementById('sortSelect').addEventListener('change', applyFilters);

['army', 'airforce', 'navy', 'marines'].forEach(id => {
    document.getElementById(id).addEventListener('change', applyFilters);
});

document.getElementById('cityModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal();
});

// Initial render
renderCities(cities);
