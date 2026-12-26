addCountry({
  name: "Singapore",
  borders: "data/singapore.geojson",
  stations: {
    "sg-woodlands": { name: "Woodlands Train Checkpoint", pos: [1.4449, 103.7691] }  // approximate
  },
  services: [
    { id: "shuttle-tebrau", name: "Shuttle Tebrau", color: "#00897b",
      segments: [["my-jb-sentral", "sg-woodlands"]] }
  ]
});
