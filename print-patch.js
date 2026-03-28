// Print & Packaging Image Patch
(function() {
  const printImages = {
    "blow-film": {
      "bubble-instability": [{url: "images/print-packaging/blowfilm_bubbleinstability_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "gauge-bands": [{url: "images/print-packaging/blowfilm_gaugebands_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "frost-line-variation": [{url: "images/print-packaging/blowfilm_frostlinevariation_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "pinstriping": [{url: "images/print-packaging/blowfilm_pinstriping_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "haze": [{url: "images/print-packaging/blowfilm_haze_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "streaks": [{url: "images/print-packaging/blowfilm_streaks_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "wrinkles": [{url: "images/print-packaging/blowfilm_wrinkles_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "gels": [{url: "images/print-packaging/blowfilm_gels_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "blocking": [{url: "images/print-packaging/blowfilm_blocking_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "die-buildup": [{url: "images/print-packaging/blowfilm_diebuildup_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}]
    },
    "cast-film": {
      "gels": [{url: "images/print-packaging/castfilm_gels_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "fish-eyes": [{url: "images/print-packaging/castfilm_fisheyes_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "die-lines": [{url: "images/print-packaging/castfilm_dielines_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "thickness-variation": [{url: "images/print-packaging/castfilm_thicknessvariation_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "wrinkles": [{url: "images/print-packaging/castfilm_wrinkles_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "haze": [{url: "images/print-packaging/castfilm_haze_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "blocking": [{url: "images/print-packaging/castfilm_blocking_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "jelly-fish": [{url: "images/print-packaging/castfilm_jellyfish_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "dimples": [{url: "images/print-packaging/castfilm_dimples_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "streaks": [{url: "images/print-packaging/castfilm_streaks_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}]
    },
    "slitting": {
      "burrs": [{url: "images/print-packaging/slitting_burrs_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "wavy-edges": [{url: "images/print-packaging/slitting_wavyedges_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "width-variation": [{url: "images/print-packaging/slitting_widthvariation_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}]
    },
    "rotogravure": {
      "banding": [{url: "images/print-packaging/rotogravure_banding_01.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}]
    }
  };

  if (typeof wikiData !== 'undefined' && wikiData.industries && wikiData.industries['print-packaging']) {
    const print = wikiData.industries['print-packaging'];
    let patchedCount = 0;
    Object.keys(printImages).forEach(processKey => {
      if (print.processes[processKey]) {
        print.processes[processKey].defects.forEach(defect => {
          const defectKey = defect.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
          if (printImages[processKey][defectKey]) {
            defect.images = printImages[processKey][defectKey];
            patchedCount++;
          } else {
            defect.images = [];
          }
        });
      }
    });
    console.log(`Print & Packaging images patched: ${patchedCount} defects`);
  }
})();