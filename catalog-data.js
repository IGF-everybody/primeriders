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
    },
    {
      "id": "providence",
      "name": "Imperial Vessel Providence",
      "known": false,
      "code": "ROUTE ORIGIN",
      "description": "Origin of the three routes recovered in Cycle 003.",
      "href": "providence.html",
      "marker": {
        "x": 43,
        "y": 67,
        "label": "PROVIDENCE",
        "approximate": true
      }
    },
    {
      "id": "imperial-staging-point",
      "name": "Imperial staging point",
      "known": false,
      "code": "RECOVERED ROUTE",
      "description": "An Imperial staging point of unknown status.",
      "marker": {
        "x": 22,
        "y": 43,
        "label": "IMPERIAL STAGING POINT",
        "approximate": true
      }
    },
    {
      "id": "organic-formations",
      "name": "Organic formations",
      "known": false,
      "code": "RECOVERED ROUTE",
      "description": "Vast organic formations of unknown origin.",
      "marker": {
        "x": 48,
        "y": 28,
        "label": "ORGANIC FORMATIONS",
        "approximate": true
      }
    },
    {
      "id": "monumental-structures",
      "name": "Monumental structures",
      "known": false,
      "code": "RECOVERED ROUTE",
      "description": "Monumental structures arranged in a recurring pattern.",
      "marker": {
        "x": 75,
        "y": 49,
        "label": "MONUMENTAL STRUCTURES",
        "approximate": true
      }
    }
  ],
  "entities": [
    {
      "id": "locusts",
      "category": "galactosphere",
      "name": "Locusts",
      "image": "assets/locust-preview.png",
      "href": "locusts.html",
      "fields": [
        [
          "First Encounter",
          "Cycle 002 — The Monument"
        ],
        [
          "Location",
          "The Monument"
        ],
        [
          "Description",
          "We encountered winged creatures with scythe-like limbs that bind metal to their bodies."
        ]
      ]
    },
    {
      "id": "razan",
      "category": "individuals",
      "name": "Razan",
      "image": "assets/razan.jpg",
      "href": "razan.html",
      "fields": [
        ["Affiliation", "Human Empire"],
        ["Role", "High Imperial Officer"],
        ["First Encounter", "Cycle 000 — Awakening"],
        ["Quote", "“I'm mostly alone here, except for a bunch of pickled brains. Yours.”"],
        ["Description", "Razan is the Imperial officer in charge of the expedition into Neterun aboard the *ISV Coherence*. Hers was the first voice we heard as we woke up, after our brains had been Extracted and installed aboard the ship.\n\nShe’s direct with us, and she made one thing clear from the start: when it comes to where this expedition goes and what it does, we’re the ones who decide."]
      ]
    }
  ],
  "structures": [
    {
      "id": "providence",
      "name": "Imperial Vessel Providence",
      "description": "The wreck of a colossal Imperial Vessel once operated by a human crew.",
      "discoveryStatus": "discovered",
      "previewLabel": "Imperial wreck",
      "previewImage": "assets/providence.png",
      "href": "providence.html"
    },
    {
      "id": "monument",
      "name": "The Monument",
      "description": "We discovered an immense, hollow structure in Neterun. Partially explored.",
      "discoveryStatus": "discovered",
      "previewImage": "assets/monument.jpg",
      "href": "monument.html"
    }
  ],
  "logs": [
    {
      "cycle": 3,
      "title": "Dead Voices",
      "href": "ciclo-003.html",
      "paragraphs": [
        "We explored the remains of the Imperial Vessel Providence, recovering the memories of its human crew.",
        "Their testimonies revealed the discovery of universal resonance and the horrors the explorers faced in Neterun.",
        "Among the recovered data, we found a partial map of the sector, revealing three new routes for our expedition."
      ]
    },
    {
      "cycle": 2,
      "title": "The Monument",
      "href": "ciclo-002.html",
      "paragraphs": [
        "We entered the Monument and encountered strange signals and organic nests. Our decision to inspect the nests unleashed a swarm of winged creatures drawn to our thrusters. With the entrance blocked by debris, we discovered the creatures’ ability to bind metal to their bodies."
      ]
    },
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
  "mapRoutes": [
    {
      "id": "route-imperial-staging-point",
      "from": "providence",
      "to": "imperial-staging-point"
    },
    {
      "id": "route-organic-formations",
      "from": "providence",
      "to": "organic-formations"
    },
    {
      "id": "route-monumental-structures",
      "from": "providence",
      "to": "monumental-structures"
    }
  ],
  "shipState": [
    {
      "id": "integrity",
      "name": "Integrity",
      "status": "damaged",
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
