const map = L.map("map").setView([4.0, 102.0], 6);
map.createPane("borders").style.zIndex = 350;   // always under the train lines

const layer = L.layerGroup().addTo(map);
const menu = document.getElementById("menu");
const list = document.getElementById("stops");
const LABEL_POS = {
  "Kedah": [6.00, 100.70],
  "Selangor": [3.35, 101.40],
  "Johor": [2.00, 103.40],
  "Sabah": [5.40, 117.00]
};

function addCountry(country) {
  fetch(country.borders)
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(geo => L.geoJSON(geo, {
      pane: "borders",
      style: { color: "#7d8b78", weight: 1, fillColor: "#f4f1e6", fillOpacity: 1 },
      onEachFeature: (f, l) => {
        const name = f.properties.shapeName || f.properties.name || "";
        const opts = { permanent: true, direction: "center", className: "state-label" };
        if (LABEL_POS[name]) L.tooltip(opts).setLatLng(LABEL_POS[name]).setContent(name).addTo(map);
        else l.bindTooltip(name, opts);
        }
    }).addTo(map))
    .catch(() => alert("Could not load " + country.borders + ". Check the file is there and that you're using the local server."));

  const h = document.createElement("h2");
  h.textContent = country.name;
  menu.appendChild(h);
  country.lines.forEach(line => {
    const b = document.createElement("button");
    b.textContent = line.name;
    b.style.setProperty("--c", line.color);
    b.setAttribute("aria-pressed", "false");
    b.onclick = () => show(line, b);
    menu.appendChild(b);
  });
}

function show(line, button) {
  const wasOn = button.getAttribute("aria-pressed") === "true";
  menu.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", "false"));
  layer.clearLayers();
  list.innerHTML = "";
  if (wasOn) return;               // second click hides the line
  button.setAttribute("aria-pressed", "true");

  // Use line.path (detailed track points) if you have it, else join the stations
  const path = line.path || line.stations.map(s => [s[1], s[2]]);
  const route = L.polyline(path, { color: line.color, weight: 4 }).addTo(layer);

  line.stations.forEach(([name, lat, lng]) => {
    const dot = L.circleMarker([lat, lng], { radius: 5, color: line.color, fillColor: "#fff", fillOpacity: 1 })
      .bindTooltip(name).addTo(layer);
    const li = document.createElement("li");
    li.textContent = name;
    li.onclick = () => { map.setView([lat, lng], 13); dot.openTooltip(); };
    list.appendChild(li);
  });
  map.fitBounds(route.getBounds(), { padding: [30, 30] });
}

