// Hydrogen Image Patch
(function() {
  const hydrogenImages = {
    "coating": {
      "coating-irregularities": [{url: "images/hydrogen/coating_defect_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "cracks": [{url: "images/hydrogen/coating_cracks_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "spots": [{url: "images/hydrogen/coating_spots_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "pinholes": [{url: "images/hydrogen/coating_pinholes_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "thickness-variation": [{url: "images/hydrogen/coating_thickness_variation_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "delamination": [{url: "images/hydrogen/coating_delamination_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "edge-defects": [{url: "images/hydrogen/coating_edge_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "contamination": [{url: "images/hydrogen/coating_contamination_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}]
    },
    "ccm-assembly": {
      "misalignment": [{url: "images/hydrogen/ccm_misalignment_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "wrinkles": [{url: "images/hydrogen/ccm_wrinkles_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "bubbles": [{url: "images/hydrogen/ccm_bubbles_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "bond-failure": [{url: "images/hydrogen/ccm_bond_failure_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "foreign-objects": [{url: "images/hydrogen/ccm_foreign_object_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "distortion": [{url: "images/hydrogen/ccm_distortion_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "edge-damage": [{url: "images/hydrogen/ccm_edge_damage_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}]
    }
  };

  if (typeof wikiData !== 'undefined' && wikiData.industries && wikiData.industries.hydrogen) {
    const hydrogen = wikiData.industries.hydrogen;
    let patchedCount = 0;
    Object.keys(hydrogenImages).forEach(processKey => {
      if (hydrogen.processes[processKey]) {
        hydrogen.processes[processKey].defects.forEach(defect => {
          const defectKey = defect.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
          if (hydrogenImages[processKey][defectKey]) {
            defect.images = hydrogenImages[processKey][defectKey];
            patchedCount++;
          } else {
            defect.images = [];
          }
        });
      }
    });
    console.log(`Hydrogen images patched: ${patchedCount} defects`);
  }
})();