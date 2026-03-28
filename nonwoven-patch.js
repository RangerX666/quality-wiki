// Nonwoven Image Patch
(function() {
  const nonwovenImages = {
    "web-formation": {
      "thick-spots": [
        {url: "images/nonwoven/web_thick_spot_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"},
        {url: "images/nonwoven/web_thick_spot_02.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}
      ],
      "thin-spots": [
        {url: "images/nonwoven/web_thin_spot_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"},
        {url: "images/nonwoven/web_thin_spot_02.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}
      ],
      "holes": [
        {url: "images/nonwoven/web_hole_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"},
        {url: "images/nonwoven/web_hole_02.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}
      ],
      "fiber-bunching": [{url: "images/nonwoven/web_fiber_bunching_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}],
      "undrawn-filaments": [{url: "images/nonwoven/web_undrawn_filaments_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}],
      "overlap": [{url: "images/nonwoven/web_overlap_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}],
      "contamination": [{url: "images/nonwoven/web_contamination_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}],
      "streaks": [{url: "images/nonwoven/web_streaks_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}]
    },
    "bonding": {
      "insufficient-bond": [{url: "images/nonwoven/bonding_insufficient_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}],
      "overbonding": [{url: "images/nonwoven/bonding_overbonding_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}],
      "bond-pattern-variation": [{url: "images/nonwoven/bonding_pattern_variation_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}],
      "pinholes": [{url: "images/nonwoven/bonding_pinholes_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}],
      "gloss-variation": [{url: "images/nonwoven/bonding_gloss_variation_01.png", source: "Unsplash", authors: "CC0", license: "Public Domain"}]
    }
  };

  if (typeof wikiData !== 'undefined' && wikiData.industries && wikiData.industries.nonwoven) {
    const nonwoven = wikiData.industries.nonwoven;
    let patchedCount = 0;
    Object.keys(nonwovenImages).forEach(processKey => {
      if (nonwoven.processes[processKey]) {
        nonwoven.processes[processKey].defects.forEach(defect => {
          const defectKey = defect.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
          if (nonwovenImages[processKey][defectKey]) {
            defect.images = nonwovenImages[processKey][defectKey];
            patchedCount++;
          } else {
            defect.images = [];
          }
        });
      }
    });
    console.log(`Nonwoven images patched: ${patchedCount} defects`);
  }
})();