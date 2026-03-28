// Rubber & Tire Image Patch
(function() {
  const rubberImages = {
    "rubber-extrusion": {
      "porosity": [{url: "images/rubber-tire/extrusion_porosity_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}],
      "surface-roughness": [{url: "images/rubber-tire/extrusion_surface_roughness_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}],
      "die-swell": [{url: "images/rubber-tire/extrusion_die_swell_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}],
      "flow-lines": [{url: "images/rubber-tire/extrusion_flow_lines_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}]
    },
    "textile-cord-calender": {
      "cord-misalignment": [{url: "images/rubber-tire/calender_cord_misalignment_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}],
      "cord-breakage": [{url: "images/rubber-tire/textile_cord_breakage_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}]
    },
    "steel-cord-calender": {
      "cord-rust": [{url: "images/rubber-tire/steel_cord_rust_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}]
    },
    "slitting": {
      "burred-edges": [{url: "images/rubber-tire/slitting_burred_edges_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}],
      "width-deviation": [{url: "images/rubber-tire/slitting_width_deviation_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}]
    },
    "bead-apex": {
      "adhesion-failure": [{url: "images/rubber-tire/bead_apex_adhesion_failure_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}]
    },
    "tire-building": {
      "bubbles": [{url: "images/rubber-tire/tire_building_bubbles_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}],
      "open-splice": [{url: "images/rubber-tire/tire_building_open_splice_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}],
      "conicity": [{url: "images/rubber-tire/tire_building_conicity_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}],
      "sidewall-indentation": [{url: "images/rubber-tire/tire_building_sidewall_indentation_01.svg", source: "Generated SVG", authors: "Quality Wiki", license: "Educational"}]
    }
  };

  if (typeof wikiData !== 'undefined' && wikiData.industries && wikiData.industries['rubber-tire']) {
    const rubber = wikiData.industries['rubber-tire'];
    let patchedCount = 0;
    Object.keys(rubberImages).forEach(processKey => {
      if (rubber.processes[processKey]) {
        rubber.processes[processKey].defects.forEach(defect => {
          const defectKey = defect.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
          if (rubberImages[processKey][defectKey]) {
            defect.images = rubberImages[processKey][defectKey];
            patchedCount++;
          } else {
            defect.images = [];
          }
        });
      }
    });
    console.log(`Rubber & Tire images patched: ${patchedCount} defects`);
  }
})();