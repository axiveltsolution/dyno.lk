import { useCallback, useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, ZoomControl, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster";
import "leaflet.markercluster/dist/MarkerCluster.css";
import {
  MapPin,
  Phone,
  Search,
  SlidersHorizontal,
  Store,
  Navigation,
  X,
} from "lucide-react";
import CommonHero from "../../../Components/CommonHero/CommonHero";
import heroImage from "../../../assets/HomeHero/herobg-5.jpeg";
import "./OurDealers.css";

// Approximate town coordinates. Replace with verified shop GPS coordinates.
const dealers = [
  {
    shop: "JOE BROTHERS",
    location: "Matara",
    address: "No.357, Nupe, Matara",
    dealer: "M.A. Rojer",
    phone: "0714955836",
    position: [5.9485, 80.5353],
  },
  {
    shop: "HASITHA ENTERPRISES",
    location: "Boralesgamuwa",
    address: "121B Jaliyagoda, Piliyandala",
    dealer: "Hasitha Veranga Ambepitiya",
    phone: "0757035520",
    position: [6.842, 79.902],
  },
  {
    shop: "MADURANGA MOTORS",
    location: "Negombo",
    address: "No.65/A, Rukmani Devi Road, Negombo",
    dealer: "L.K.K.M.Prethiwardhana",
    phone: "0776782922",
    position: [7.2083, 79.8358],
  },
  {
    shop: "DYNO HOUSE",
    location: "Maho",
    address: "Near To Saman Service Center, Madagalla Road, Maho",
    dealer: "Saman Bandara",
    phone: "0710740171",
    position: [7.8167, 80.25],
  },
  {
    shop: "DYNO HOUSE POLPITHIGAMA",
    location: "Polpithigama",
    address: "Near To Saman Service Center, Madagalla Road, Maho",
    dealer: "Saman Bandara",
    phone: "0710740171",
    position: [7.8172, 80.405],
  },
  {
    shop: "DDK ENTERPRISES",
    location: "Matale",
    address: "Mandandawela, Dambulla Road, Matale",
    dealer: "E.M.C.P.Ekanayake",
    phone: "0773544964",
    position: [7.4675, 80.6234],
  },
  {
    shop: "BRIGHTEN LANKA PVT LTD",
    location: "Kegalle",
    address: "399 Kandy Colombo Rd, Kegalle",
    dealer: "M.A.H.L.Bandara",
    phone: "0742964558",
    position: [7.2513, 80.3464],
  },
  {
    shop: "HIRU MOTORS",
    location: "Narammala",
    address: "No.186, Kuliyapitiya Road, Narammala",
    dealer: "K.D.A.Rathnayaka",
    phone: "0778111197",
    position: [7.4344, 80.2214],
  },
  {
    shop: "RAHLA AUTO MART",
    location: "Oddamavadi",
    address: "No.93, Main Street, Oddamavadi",
    dealer: "M.M.Rikas",
    phone: "0774939450",
    position: [7.9031, 81.524],
  },
  {
    shop: "VERZES ENTERPRICES",
    location: "Kaduwela",
    address: "157/4 Kandy Road, Bandarawaththa, Biyagama",
    dealer: "R.M.K.G.V.G.Tharuka",
    phone: "0783625681",
    position: [6.936, 79.984],
  },
  {
    shop: "SINHAGIRI TRADING",
    location: "Anuradhapura",
    address: "3164/14 Dahayyagama Junction Anuradhapura",
    dealer: "R.M.T.S.B.Rathnayaka",
    phone: "0772770001",
    position: [8.3114, 80.4037],
  },
  {
    shop: "RIVORA MOTORS",
    location: "Galle",
    address: "Koggalakade Junction, No.214A, Wakwella Road, Galle",
    dealer: "Osara Rathnayake",
    phone: "0767181695",
    position: [6.0535, 80.221],
  },
  {
    shop: "SENKADAGALA FINACE",
    location: "Nugegoda",
    address: "No 257 C D C 1/2 Stanley Thilakaratne Mawatha, Nugegoda",
    dealer: "Senkadagala Finance",
    phone: "0112856600",
    position: [6.872, 79.889],
  },
  {
    shop: "RYDEX ENTERPRISES",
    location: "Elpitiya",
    address: "Igalkanda Junction, Ambalangoda Rd, Elpitiya",
    dealer: "Lahiru",
    phone: "0719342056",
    position: [6.293, 80.162],
  },
  {
    shop: "AKII MOTORS",
    location: "Chavakachcheri",
    address: "Bus Stand Road, Chavakachcheri",
    dealer: "Sriskantharajah Dinesh",
    phone: "0777632454",
    position: [9.657, 80.162],
  },
  {
    shop: "TANAKA ENTERPRISES",
    location: "Embilipitiya",
    address: "559, kiralawelkatuwa, Embilipitiya",
    dealer: "Danupa Sangeeth Manawadu",
    phone: "0778342437",
    position: [6.343, 80.849],
  },
  {
    shop: "DYNO SHOWROOM",
    location: "Makumbura",
    address: "No. 376C High-level Road Makumbura, Pannipitiya",
    dealer: "DYNO SHOWROOM",
    phone: "0768003289",
    position: [6.8396, 79.9781],
  },
  {
    shop: "TESHAN ENTERPRICES",
    location: "Kalutara",
    address: "No 412,Galle road ,Kaluthara North",
    dealer: "",
    phone: "0772851356",
    position: [6.596, 79.96],
  },
];

const locations = [...new Set(dealers.map(({ location }) => location))].sort(
  (first, second) => first.localeCompare(second)
);

const sriLankaBounds = [[5.85, 79.65], [9.9, 82.05]];

const blueDot = L.divIcon({
  className: "dealer-map-icon",
  html: '<span class="dealer-blue-dot"></span>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  popupAnchor: [0, -10],
});

const selectedDot = L.divIcon({
  className: "dealer-map-icon is-selected",
  html: '<span class="dealer-blue-dot"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
  popupAnchor: [0, -12],
});

function googleMapsUrl(dealer) {
  // Search the named town and shop; this is not a verified Google Place ID.
  const query = `${dealer.shop}, ${dealer.location}, Sri Lanka`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function MapView({ selectedLocation }) {
  const map = useMap();

  useEffect(() => {
    const resize = () => map.invalidateSize();
    const observer = new ResizeObserver(resize);
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  useEffect(() => {
    const selected = dealers.find((item) => item.location === selectedLocation);
    if (selected) {
      map.setView(selected.position, 14, { animate: false });
    } else {
      map.fitBounds(sriLankaBounds, { padding: [18, 18], animate: false });
    }
  }, [map, selectedLocation]);

  return null;
}

// Build popup elements using textContent instead of interpolating HTML.
function createDealerPopup(dealer, onSelectLocation) {
  const content = document.createElement("div");
  content.className = "dealer-popup-content";

  const addText = (tag, text, className) => {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    content.appendChild(element);
    return element;
  };

  addText("span", dealer.location, "dealer-popup-town");
  addText("h3", dealer.shop);
  addText("p", dealer.address);
  if (dealer.dealer) addText("p", dealer.dealer, "dealer-popup-person");

  const phone = addText("a", `Call ${dealer.phone}`, "dealer-popup-phone");
  phone.href = `tel:${dealer.phone}`;

  const button = addText("button", "Show in directory", "dealer-popup-filter");
  button.type = "button";
  button.addEventListener("click", () => onSelectLocation(dealer.location));

  const link = addText("a", "Search on Google Maps");
  link.href = googleMapsUrl(dealer);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  addText("small", "Approximate town location");
  return content;
}

function DealerMarkerClusters({ selectedLocation, onSelectLocation }) {
  const map = useMap();

  useEffect(() => {
    const clusterGroup = L.markerClusterGroup({
      maxClusterRadius: 36,
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      spiderfyOnMaxZoom: true,
      iconCreateFunction: (cluster) => L.divIcon({
        className: "dealer-cluster-icon",
        html: `<span>${cluster.getChildCount()}</span>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      }),
    });

    dealers.forEach((dealer) => {
      const marker = L.marker(dealer.position, {
        icon: selectedLocation === dealer.location ? selectedDot : blueDot,
        title: `${dealer.shop} — ${dealer.location}`,
        alt: `${dealer.shop} in ${dealer.location}`,
        keyboard: true,
      });
      marker.on("add", () => {
        marker.getElement()?.setAttribute("aria-label", `${dealer.shop} in ${dealer.location}`);
      });
      marker.bindPopup(createDealerPopup(dealer, onSelectLocation), {
        className: "dealer-map-popup",
        maxWidth: 290,
      });
      clusterGroup.addLayer(marker);
    });

    map.addLayer(clusterGroup);
    return () => {
      map.removeLayer(clusterGroup);
      clusterGroup.clearLayers();
    };
  }, [map, selectedLocation, onSelectLocation]);

  return null;
}

function SriLankaMap({ onSelectLocation, selectedLocation }) {
  return (
    <MapContainer
      className="dealers-map"
      bounds={sriLankaBounds}
      boundsOptions={{ padding: [24, 24] }}
      minZoom={5}
      maxZoom={19}
      zoomSnap={0.5}
      zoomDelta={0.5}
      scrollWheelZoom={true}
      wheelPxPerZoomLevel={100}
      zoomControl={false}
      dragging={true}
      touchZoom={true}
      doubleClickZoom={true}
      keyboard={true}
    >
      <TileLayer
        attribution={'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
        noWrap={true}
      />
      <ZoomControl position="topright" />
      <MapView selectedLocation={selectedLocation} />
      <DealerMarkerClusters
        selectedLocation={selectedLocation}
        onSelectLocation={onSelectLocation}
      />
    </MapContainer>
  );
}

function DealerCard({ dealer }) {
  return (
    <article className="dealer-card">
      <div className="dealer-card-top">
        <span className="dealer-card-icon" aria-hidden="true"><Store size={22} /></span>
        <span className="dealer-card-location"><MapPin size={15} aria-hidden="true" />{dealer.location}</span>
      </div>
      <h3 className="dealer-card-name">{dealer.shop}</h3>
      <p className="dealer-card-address">{dealer.address}</p>
      <div className="dealer-card-contact">
        <span className="dealer-card-label">Dealer / Contact person</span>
        <span className="dealer-card-value">{dealer.dealer || "Not provided"}</span>
      </div>
      <div className="dealer-card-actions">
        <a className="dealer-phone" href={`tel:${dealer.phone}`}>
          <Phone size={16} aria-hidden="true" />{dealer.phone}
        </a>
        <a className="dealer-directions" href={googleMapsUrl(dealer)} target="_blank" rel="noopener noreferrer">
          <Navigation size={16} aria-hidden="true" /> Map
        </a>
      </div>
    </article>
  );
}

export default function OurDealers() {
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const selectDealerLocation = useCallback((location) => {
    setSearch("");
    setSelectedLocation(location);
  }, []);

  const filteredDealers = useMemo(() => {
    const query = search.trim().toLowerCase();

    return dealers.filter((dealer) => {
      const matchesLocation =
        !selectedLocation || dealer.location === selectedLocation;
      const matchesSearch =
        !query ||
        [
          dealer.shop,
          dealer.location,
          dealer.address,
          dealer.dealer,
          dealer.phone,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesLocation && matchesSearch;
    });
  }, [search, selectedLocation]);

  const clearFilters = () => {
    setSearch("");
    setSelectedLocation("");
  };

  return (
    <div className="our-dealers-page">
      <CommonHero
        title="Our Dealers"
        subtitle="Find your nearest DYNO dealer anywhere in Sri Lanka."
        bgImage={heroImage}
        parentPage="Company"
      />

      <section className="dealers-map-section">
        <div className="container">
          <div className="dealers-section-heading">
            <span className="dealers-eyebrow">Across the island</span>
            <h2>Find a DYNO dealer near you</h2>
            <p>
              Explore our dealer network on the map or search the directory
              below.
            </p>
          </div>
          <div className="dealers-map-panel">
            <div className="dealers-map-copy">
              <span className="dealers-map-count">
                <span className="dealers-live-dot" />
                {dealers.length} dealer locations
              </span>
              <p>Scroll or use + / − to zoom. Select a blue marker to view dealer details.</p>
            </div>
            <SriLankaMap
              onSelectLocation={selectDealerLocation}
              selectedLocation={selectedLocation}
            />
            <div className="dealers-map-legend">
              <span className="dealers-legend-dot" />
              <span>Dealer location (approximate)</span>
              <span className="dealer-legend-cluster" aria-hidden="true">2</span>
              <span>Grouped dealers (zoom to expand)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="dealers-directory-section">
        <div className="container">
          <div className="dealers-directory-heading">
            <div>
              <span className="dealers-eyebrow">Dealer directory</span>
              <h2>Connect with our dealers</h2>
            </div>
            <span className="dealers-results-count" aria-live="polite">
              Showing {filteredDealers.length} of {dealers.length}
            </span>
          </div>

          <div className="dealers-filters">
            <label className="dealer-search">
              <Search size={19} aria-hidden="true" />
              <span className="dealers-visually-hidden">Search dealers</span>
              <input
                type="search"
                placeholder="Search by dealer, town or phone"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <label className="dealer-location-filter">
              <SlidersHorizontal size={17} aria-hidden="true" />
              <span className="dealers-visually-hidden">Filter by location</span>
              <select
                value={selectedLocation}
                onChange={(event) => setSelectedLocation(event.target.value)}
              >
                <option value="">All locations</option>
                {locations.map((location) => (
                  <option value={location} key={location}>
                    {location}
                  </option>
                ))}
              </select>
            </label>
            {(search || selectedLocation) && (
              <button
                className="dealer-clear-filters"
                type="button"
                onClick={clearFilters}
              >
                <X size={15} />
                Clear filters
              </button>
            )}
          </div>

          {filteredDealers.length > 0 ? (
            <div className="dealers-grid">
              {filteredDealers.map((dealer) => (
                <DealerCard key={dealer.shop} dealer={dealer} />
              ))}
            </div>
          ) : (
            <div className="dealers-empty-state">
              <Search size={25} />
              <h3>No dealers found</h3>
              <p>Try another search or clear your filters.</p>
              <button
                className="dealer-clear-filters"
                type="button"
                onClick={clearFilters}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
