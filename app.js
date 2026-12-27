const map = L.map("map").setView([4.0, 102.0], 6);
map.createPane("borders").style.zIndex = 350;   // always under the train lines

const layer = L.layerGroup().addTo(map);
const menu = document.getElementById("menu");
const list = document.getElementById("stops");
const STATIONS = {};   // filled by every country file
const LABEL_POS = {
  "Kedah": [6.00, 100.70],
  "Selangor": [3.35, 101.40],
  "Johor": [2.00, 103.40],
  "Sabah": [5.40, 117.00]
};

function addCountry(country) {
  Object.assign(STATIONS, country.stations);

  fetch(country.borders)
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(geo => L.geoJSON(geo, {
      pane: "borders",
      onEachFeature: (f, l) => {
        const name = f.properties.shapeName || f.properties.name || "";
        const opts = { permanent: true, direction: "center", className: "state-label" };
        if (LABEL_POS[name]) L.tooltip(opts).setLatLng(LABEL_POS[name]).setContent(name).addTo(map);
        else l.bindTooltip(name, opts);
      }
    }).addTo(map))
    .catch(() => alert("Could not load " + country.borders + ". Check the file is there."));

  const h = document.createElement("h2");
  h.textContent = country.name;
  menu.appendChild(h);
    const groups = {};
  country.services.forEach(service => {
    let parent = menu;
    if (service.group) {
      if (!groups[service.group]) {
        const head = document.createElement("button");
        const box = document.createElement("div");
        head.textContent = service.group + " ▸";
        head.style.setProperty("--c", service.color);  // colour of its first service
        box.className = "sub";
        box.hidden = true;
        head.onclick = () => {
          box.hidden = !box.hidden;
          head.textContent = service.group + (box.hidden ? " ▸" : " ▾");
        };
        menu.append(head, box);
        groups[service.group] = box;
      }
      parent = groups[service.group];
    }
    const b = document.createElement("button");
    b.textContent = service.name;
    b.style.setProperty("--c", service.color);
    b.setAttribute("aria-pressed", "false");
    b.onclick = () => show(service, b);
    parent.appendChild(b);
  });
}

function show(service, button) {
  const wasOn = button.getAttribute("aria-pressed") === "true";
  menu.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", "false"));
  layer.clearLayers();
  list.innerHTML = "";
  if (wasOn) return;               // second click hides the line
  button.setAttribute("aria-pressed", "true");

  const path = service.segments.map(seg => seg.map(id => STATIONS[id].pos));
  const route = L.polyline(path, { color: service.color, weight: 4 }).addTo(layer);

  // A Set stops junction stations from being listed twice
  new Set(service.stops || service.segments.flat()).forEach(id => {
    const { name, pos } = STATIONS[id];
    const dot = L.circleMarker(pos, { radius: 5, color: service.color, fillColor: "#fff", fillOpacity: 1 })
      .bindTooltip(name).addTo(layer);
    const li = document.createElement("li");
    li.textContent = name;
    li.onclick = () => { map.setView(pos, 13); dot.openTooltip(); };
    list.appendChild(li);
  });
  map.fitBounds(route.getBounds(), { padding: [30, 30] });
}
