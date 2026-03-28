// Battery Image Patch - Using actual local image files
(function() {
  const batteryImages = {
    "coating": {
      "pinholes": [
        {url: "images/battery/coating_pinholes_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_pinholes_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_pinholes_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "agglomerates": [
        {url: "images/battery/coating_agglomerates_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_agglomerates_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_agglomerates_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "stripes": [
        {url: "images/battery/coating_stripes_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_stripes_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "mud-cracks": [
        {url: "images/battery/coating_mud-cracks_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_mud-cracks_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "coating-cracks": [
        {url: "images/battery/coating_coating-cracks_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_coating-cracks_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "edge-defects": [
        {url: "images/battery/coating_edge-defects_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_edge-defects_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "contamination": [
        {url: "images/battery/coating_contamination_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_contamination_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/coating_contamination_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ]
    },
    "calender": {
      "edge-wrinkles": [
        {url: "images/battery/calender_edge-wrinkles_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/calender_edge-wrinkles_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/calender_edge-wrinkles_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "delamination": [
        {url: "images/battery/calender_delamination_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/calender_delamination_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/calender_delamination_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ]
    },
    "slitter": {
      "burrs": [
        {url: "images/battery/slitter_burrs_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/slitter_burrs_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/slitter_burrs_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ]
    },
    "notching": {
      "burrs": [
        {url: "images/battery/notching_burrs_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/notching_burrs_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "position-error": [
        {url: "images/battery/notching_position-error_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/notching_position-error_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ]
    },
    "stacking": {
      "misalignment": [
        {url: "images/battery/stacking_misalignment_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/stacking_misalignment_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/stacking_misalignment_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "foreign-particles": [
        {url: "images/battery/stacking_foreign-particles_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/stacking_foreign-particles_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/stacking_foreign-particles_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ]
    },
    "winding": {
      "wrinkles": [
        {url: "images/battery/winding_wrinkles_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/winding_wrinkles_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/winding_wrinkles_3.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "delamination": [
        {url: "images/battery/winding_delamination_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/winding_delamination_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ]
    },
    "z-folding": {
      "delamination": [
        {url: "images/battery/z-folding_delamination_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/z-folding_delamination_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ],
      "misalignment": [
        {url: "images/battery/z-folding_misalignment_1.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/battery/z-folding_misalignment_2.png", source: "Canvas Generated", authors: "Quality Wiki", license: "Educational"}
      ]
    }
  };

  if (typeof wikiData !== 'undefined' && wikiData.industries && wikiData.industries.battery) {
    const battery = wikiData.industries.battery;
    let patchedCount = 0;
    Object.keys(batteryImages).forEach(processKey => {
      if (battery.processes[processKey]) {
        battery.processes[processKey].defects.forEach(defect => {
          const defectKey = defect.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
          if (batteryImages[processKey][defectKey]) {
            defect.images = batteryImages[processKey][defectKey];
            patchedCount++;
          } else {
            defect.images = [];
          }
        });
      }
    });
    console.log(`Battery images patched: ${patchedCount} defects`);
  }
})();