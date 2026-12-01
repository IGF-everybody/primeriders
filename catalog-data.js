// Public expedition catalogue.
window.HG_CATALOG = {
  "regions": [
    {
      "id": "arrival-sector",
      "name": "Arrival Sector",
      "known": false,
      "code": "REGION 01",
      "description": "Expedition entry region. Partial environmental data.",
      "href": "arrival-sector.html",
      "marker": {
        "label": "ARRIVAL SECTOR",
        "x": 34.625,
        "y": 79.375,
        "unknown": false,
        "labelPosition": "above"
      }
    }
  ],
  "entities": [
    {
      "id": "razan",
      "category": "individuals",
      "name": "Razan",
      "image": "assets/razan.jpg",
      "fields": [
        ["Affiliation", "Human Empire"],
        ["Role", "High Imperial Officer"],
        ["First Encounter", "Cycle 000 — Awakening"],
        ["Quote", "“I'm mostly alone here, except for a bunch of pickled brains. Yours.”"],
        ["Description", "Razan is the Imperial officer in charge of the expedition into Neterun aboard the *ISV Coherence*. Hers was the first voice we heard as we woke up, after our brains had been Extracted and installed aboard the ship.\n\nShe’s direct with us, and she made one thing clear from the start: when it comes to where this expedition goes and what it does, we’re the ones who decide."]
      ]
    }
  ],
  "structures": [],
  "logs": [
    {
      "cycle": 1,
      "title": "Anomaly",
      "href": "ciclo-001.html",
      "paragraphs": [
        "After the anomaly knocked some of the Coherence’s systems offline, High Imperial Officer Razan brought the auxiliaries back online and restored our sight. We took the ship into deep space and approached an immense, apparently hollow structure. Its signals defied our systems. Our collective decision was to enter."
      ]
    },
    {
      "cycle": 0,
      "title": "Awakening",
      "href": "ciclo-000.html",
      "paragraphs": [
        "We awoke as raiders aboard the Imperial Synaptic Vessel Coherence, our minds connected and our memories overlapping. Our first collective decision brought us toward Razan, the Imperial Officer leading the expedition into the newly discovered Galaxy of Neterun. We learned that together we could control the ship. Database synchronization flagged unregistered cargo, then everything went dark."
      ]
    }
  ],
  "mapRoutes": [],
  "shipState": [
    {
      "id": "integrity",
      "name": "Integrity",
      "status": "stable",
      "description": "The physical condition of the vessel."
    },
    {
      "id": "cohesion",
      "name": "Cohesion",
      "status": "stable",
      "description": "The condition of the collective mind."
    }
  ]
};
