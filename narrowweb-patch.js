// Narrow Web & Label Image Patch
(function() {
  const narrowwebImages = {
    "printing": {
      "color-variation": [
        {url: "images/narrowweb/printing_colorvariation_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/narrowweb/color_variation_1.jpg", source: "Wikimedia", authors: "CC0", license: "Public Domain"}
      ],
      "registration-error": [
        {url: "images/narrowweb/printing_registrationerror_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"},
        {url: "images/narrowweb/registration_error_1.jpg", source: "Wikimedia", authors: "CC0", license: "Public Domain"}
      ],
      "dot-gain": [{url: "images/narrowweb/printing_dotgain_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "halo": [{url: "images/narrowweb/printing_halo_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "pinholing": [{url: "images/narrowweb/printing_pinholing_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "smearing": [{url: "images/narrowweb/printing_smearing_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "dirty-print": [{url: "images/narrowweb/printing_dirtyprint_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "streaks": [{url: "images/narrowweb/printing_streaks_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}]
    },
    "die-cutting": {
      "cutting": [{url: "images/narrowweb/diecutting_cutting_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "crushing": [{url: "images/narrowweb/diecutting_crushing_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "registration-error": [{url: "images/narrowweb/diecutting_registrationerror_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "label-lifting": [{url: "images/narrowweb/diecutting_labellifting_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}],
      "matrix-breakage": [{url: "images/narrowweb/diecutting_matrixbreakage_1.png", source: "Generated", authors: "Quality Wiki", license: "Educational"}]
    }
  };

  if (typeof wikiData !== 'undefined' && wikiData.industries && wikiData.industries['narrowweb-label']) {
    const narrowweb = wikiData.industries['narrowweb-label'];
    let patchedCount = 0;
    Object.keys(narrowwebImages).forEach(processKey => {
      if (narrowweb.processes[processKey]) {
        narrowweb.processes[processKey].defects.forEach(defect => {
          const defectKey = defect.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
          if (narrowwebImages[processKey][defectKey]) {
            defect.images = narrowwebImages[processKey][defectKey];
            patchedCount++;
          } else {
            defect.images = [];
          }
        });
      }
    });
    console.log(`Narrow Web & Label images patched: ${patchedCount} defects`);
  }
})();