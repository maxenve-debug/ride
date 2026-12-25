// One file per country.
addCountry({
  name: "Malaysia",
  borders: "data/malaysia-states.geojson",

  // Each station is stored once. Coordinates are approximate.
  stations: {
    "my-padang-besar": { name: "Padang Besar", pos: [6.663, 100.322] },
    "my-arau": { name: "Arau", pos: [6.430, 100.270] },
    "my-anak-bukit": { name: "Anak Bukit", pos: [6.183276, 100.374734] },
    "my-alor-setar": { name: "Alor Setar", pos: [6.115, 100.368] },
    "my-gurun": { name: "Gurun", pos: [5.8245065, 100.4775617] },
    "my-sungai-petani": { name: "Sungai Petani", pos: [5.644, 100.489] },
    "my-tasek-gelugor": { name: "Tasek Gelugor", pos: [5.4818997, 100.4950499] },
    "my-bukit-mertajam": { name: "Bukit Mertajam", pos: [5.362, 100.459] },
    "my-nibong-tebal": { name: "Nibong Tebal", pos: [5.1693951, 100.4797769] },
    "my-parit-buntar": { name: "Parit Buntar", pos: [5.127, 100.493] },
    "my-bagan-serai": { name: "Bagan Serai", pos: [5.02816, 100.5265] },
    "my-taiping": { name: "Taiping", pos: [4.853, 100.750] },
    "my-kuala-kangsar": { name: "Kuala Kangsar", pos: [4.769, 100.933] },
    "my-sungai-siput": { name: "Sungai Siput", pos: [4.8187, 101.068] },
    "my-ipoh": { name: "Ipoh", pos: [4.597, 101.074] },
    "my-batu-gajah": { name: "Batu Gajah", pos: [4.469, 101.036] },
    "my-kampar": { name: "Kampar", pos: [4.309, 101.154] },
    "my-tapah-road": { name: "Tapah Road", pos: [4.171, 101.195] },
    "my-sungkai": { name: "Sungkai", pos: [3.997, 101.305] },
    "my-slim-river": { name: "Slim River", pos: [3.827, 101.399] },
    "my-tanjung-malim": { name: "Tanjung Malim", pos: [3.685, 101.518] },
    "my-batang-kali": { name: "Batang Kali", pos: [3.468, 101.635] },
    "my-rawang": { name: "Rawang", pos: [3.319, 101.575] },
    "my-sungai-buloh": { name: "Sungai Buloh", pos: [3.206, 101.580] },
    "my-kepong-sentral": { name: "Kepong Sentral", pos: [3.208, 101.623] },
    "my-kuala-lumpur": { name: "Kuala Lumpur", pos: [3.139, 101.693] },
    "my-kl-sentral": { name: "KL Sentral", pos: [3.134, 101.686] },
    "my-bandar-tasik-selatan": { name: "Bandar Tasik Selatan", pos: [3.076, 101.691] },
    "my-kajang": { name: "Kajang", pos: [2.983, 101.791] },
    "my-seremban": { name: "Seremban", pos: [2.719, 101.941] },
    "my-rembau": { name: "Rembau", pos: [2.596, 102.086] },
    "my-pulau-sebang-tampin": { name: "Pulau Sebang/Tampin", pos: [2.464, 102.226] },
    "my-batang-melaka": { name: "Batang Melaka", pos: [2.473, 102.413] },
    "my-gemas": { name: "Gemas", pos: [2.580, 102.612] },
    "my-segamat": { name: "Segamat", pos: [2.507, 102.814] },
    "my-labis": { name: "Labis", pos: [2.383, 103.017] },
    "my-bekok": { name: "Bekok", pos: [2.296, 103.126] },
    "my-paloh": { name: "Paloh", pos: [2.190, 103.185] },
    "my-kluang": { name: "Kluang", pos: [2.031, 103.318] },
    "my-rengam": { name: "Rengam", pos: [1.884, 103.400] },
    "my-layang-layang": { name: "Layang-Layang", pos: [1.814, 103.470] },
    "my-kulai": { name: "Kulai", pos: [1.662, 103.599] },
    "my-kempas-baru": { name: "Kempas Baru", pos: [1.535, 103.720] },
    "my-jb-sentral": { name: "JB Sentral", pos: [1.463, 103.764] },
    "my-butterworth": { name: "Butterworth", pos: [5.394, 100.366] },
  },

  // "segments" lists the station IDs in order. A branch gets its own segment.
  services: [
    { id: "my-ets", name: "KTM ETS", color: "#c8102e", segments: [
      [
        "my-padang-besar", "my-arau", "my-anak-bukit", "my-alor-setar",
        "my-gurun", "my-sungai-petani", "my-tasek-gelugor", "my-bukit-mertajam",
        "my-nibong-tebal", "my-parit-buntar", "my-bagan-serai", "my-taiping",
        "my-kuala-kangsar", "my-sungai-siput", "my-ipoh", "my-batu-gajah",
        "my-kampar", "my-tapah-road", "my-sungkai", "my-slim-river",
        "my-tanjung-malim", "my-batang-kali", "my-rawang", "my-sungai-buloh",
        "my-kepong-sentral", "my-kuala-lumpur", "my-kl-sentral", "my-bandar-tasik-selatan",
        "my-kajang", "my-seremban", "my-rembau", "my-pulau-sebang-tampin",
        "my-batang-melaka", "my-gemas", "my-segamat", "my-labis",
        "my-bekok", "my-paloh", "my-kluang", "my-rengam",
        "my-layang-layang", "my-kulai", "my-kempas-baru", "my-jb-sentral"
      ],
      ["my-bukit-mertajam", "my-butterworth"]
    ]}
  ]
});
