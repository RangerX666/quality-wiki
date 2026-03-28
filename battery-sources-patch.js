// Battery Academic Sources Patch - Integrates scientific papers and references
(function() {
  const batterySources = {
    "coating": {
      "pinholes": {
        sources: [
          { title: "Effect of electrode manufacturing defects on electrochemical performance", authors: "Mohanty et al.", journal: "Journal of Power Sources", year: 2016, doi: "10.1016/j.jpowsour.2016.02.012", url: "https://www.osti.gov/biblio/1240551" },
          { title: "Coating Defects of Lithium-Ion Battery Electrodes and Their Inline Detection", authors: "Krohn et al.", journal: "MDPI Batteries", year: 2023, doi: "10.3390/batteries9020111", url: "https://www.mdpi.com/2313-0105/9/2/111" }
        ]
      },
      "agglomerates": {
        sources: [
          { title: "Effect of electrode manufacturing defects on electrochemical performance", authors: "Mohanty et al.", journal: "Journal of Power Sources", year: 2016, doi: "10.1016/j.jpowsour.2016.02.012", url: "https://www.osti.gov/biblio/1240551" }
        ]
      },
      "stripes": {
        sources: [
          { title: "Coating Defects of Lithium-Ion Battery Electrodes and Their Inline Detection", authors: "Krohn et al.", journal: "MDPI Batteries", year: 2023, doi: "10.3390/batteries9020111", url: "https://www.mdpi.com/2313-0105/9/2/111" }
        ]
      },
      "mud-cracks": {
        sources: [
          { title: "Coating Defects of Lithium-Ion Battery Electrodes and Their Inline Detection", authors: "Krohn et al.", journal: "MDPI Batteries", year: 2023, doi: "10.3390/batteries9020111", url: "https://www.mdpi.com/2313-0105/9/2/111" }
        ]
      },
      "coating-cracks": {
        sources: [
          { title: "Coating Defects of Lithium-Ion Battery Electrodes and Their Inline Detection", authors: "Krohn et al.", journal: "MDPI Batteries", year: 2023, doi: "10.3390/batteries9020111", url: "https://www.mdpi.com/2313-0105/9/2/111" }
        ]
      },
      "edge-defects": {
        sources: [
          { title: "Edge Formation in High-Speed Intermittent Slot-Die Coating", authors: "Diehm et al.", journal: "Energy Technology", year: 2019, doi: "10.1002/ente.201900137" }
        ]
      },
      "contamination": {
        sources: [
          { title: "Effect of electrode manufacturing defects on electrochemical performance", authors: "Mohanty et al.", journal: "Journal of Power Sources", year: 2016, doi: "10.1016/j.jpowsour.2016.02.012", url: "https://www.osti.gov/biblio/1240551" }
        ]
      },
      "thickness-variation": {
        sources: [
          { title: "Quality control tool of electrode coating based on X-ray radiography", authors: "Etiemble et al.", journal: "Journal of Power Sources", year: 2015, doi: "10.1016/j.jpowsour.2015.08.030" }
        ]
      }
    },
    "calender": {
      "edge-wrinkles": {
        sources: [
          { title: "Insights into Influencing Electrode Calendering on the Battery Performance", authors: "Abdollahifar et al.", journal: "Advanced Energy Materials", year: 2023, doi: "10.1002/aenm.202300973", url: "https://advanced.onlinelibrary.wiley.com/doi/full/10.1002/aenm.202300973" },
          { title: "Concepts for the Reduction of Longitudinal Wrinkles During Calendering", journal: "ScienceDirect", year: 2024, url: "https://www.sciencedirect.com/science/article/pii/S221282712401271X" }
        ]
      },
      "ear-fracture": {
        sources: [
          { title: "Mechanics and deformation behavior of lithium-ion battery electrode during calendering", journal: "ScienceDirect", year: 2024, url: "https://www.sciencedirect.com/science/article/abs/pii/S2352152X2401106X" }
        ]
      },
      "spring-back": {
        sources: [
          { title: "Evaluation of Deformation Behavior and Fast Elastic Recovery", journal: "ResearchGate", year: 2022, url: "https://www.researchgate.net/publication/358027498" },
          { title: "Calendering of Silicon-Containing Electrodes", journal: "MDPI Batteries", year: 2022, doi: "10.3390/batteries8040046", url: "https://www.mdpi.com/2313-0105/8/4/46" }
        ]
      },
      "delamination": {
        sources: [
          { title: "Effect of calendering on electrode microstructure", journal: "Journal of Power Sources", year: 2018 }
        ]
      }
    },
    "slitter": {
      "burrs": {
        sources: [
          { title: "Burr Detection During Battery Manufacturing", authors: "Leica Microsystems", journal: "Technical Application Note", year: 2025, url: "https://www.leica-microsystems.com/science-lab/industrial/burr-detection-during-battery-manufacturing/" },
          { title: "Dry Slitting of Battery Foils", authors: "Sollex", journal: "Industry Technical Blog", year: 2025, url: "https://www.sollex.com/blog/post/converting-slitting-of-aluminium-copper-foils-without-lubrication" },
          { title: "Causes and solutions for burrs on lithium battery electrode", authors: "Xiaowei", journal: "Technical Blog", year: 2025, url: "https://xiaoweitop.com/blogs/causes-and-solutions-for-burrs-on-lithium-battery-electrode/" }
        ]
      },
      "wave-edge": {
        sources: [
          { title: "Dry Slitting of Battery Foils", authors: "Sollex", journal: "Industry Technical Blog", year: 2025, url: "https://www.sollex.com/blog/post/converting-slitting-of-aluminium-copper-foils-without-lubrication" }
        ]
      },
      "width-variation": {
        sources: [
          { title: "How to Choose the Right Electrode Slitting Machine", authors: "XHS Battery Machine", journal: "Industry Guide", year: 2025, url: "https://www.xhsmachine.com/how-to-choose-the-right-electrode-slitting-machine-for-your-battery-production-line/" }
        ]
      }
    },
    "notching": {
      "burrs": {
        sources: [
          { title: "Yujin Technology Precision Die and Notching Press Solutions", authors: "THE ELEC", journal: "Korea Electronics Industry Media", year: 2026, url: "https://www.thelec.net/news/articleView.html?idxno=5716" },
          { title: "Analysis of Manufacturing-Induced Defects Using Computed Tomography", journal: "MDPI Energies", year: 2018, doi: "10.3390/en11040925", url: "https://www.mdpi.com/1996-1073/11/4/925" }
        ]
      },
      "residual-chips": {
        sources: [
          { title: "How to Choose the Right Electrode Notching Machine", authors: "XHS Battery Machine", journal: "Industry Technical Guide", year: 2025, url: "https://www.xhsmachine.com/how-to-choose-the-right-electrode-notching-machine-for-your-battery-production-line/" }
        ]
      }
    },
    "stacking": {
      "misalignment": {
        sources: [
          { title: "Nondestructive Defect Detection in Battery Pouch Cells", authors: "Pitta Bauermann et al.", journal: "Energy Technology", year: 2023, doi: "10.1002/ente.202300323", url: "https://onlinelibrary.wiley.com/doi/full/10.1002/ente.202300323" },
          { title: "Unveiling hidden dangers: How manufacturing defects threaten lithium-ion battery safety", authors: "EurekAlert", journal: "Science News", year: 2024, url: "https://www.eurekalert.org/news-releases/1098967" }
        ]
      },
      "foreign-particles": {
        sources: [
          { title: "Detection of Manufacturing Defects Using Computed Tomography", journal: "MDPI Energies", year: 2023, doi: "10.3390/en16196958", url: "https://www.mdpi.com/1996-1073/16/19/6958" },
          { title: "Unveiling hidden dangers: How manufacturing defects threaten lithium-ion battery safety", authors: "EurekAlert", journal: "Science News", year: 2024, url: "https://www.eurekalert.org/news-releases/1098967" }
        ]
      }
    },
    "winding": {
      "telescoping": {
        sources: [
          { title: "Winding vs. Stacking for Prismatic Cells", authors: "XHS Battery Machine", journal: "Industry Technical Guide", year: 2025, url: "https://www.xhsmachine.com/winding-vs-stacking-for-prismatic-cells-equipment-differences-process-selection-guide/" }
        ]
      },
      "wrinkles": {
        sources: [
          { title: "Causes and Solutions for Lithium Battery Separator Wrinkling", authors: "TOB Machine", journal: "Industry Technical Blog", year: 2024, url: "https://www.tobmachine.com/blog/causes-and-solutions-for-lithium-battery-separator-wrinkling_b143" },
          { title: "What are the advantages and disadvantages of winding batteries?", authors: "Large Power", journal: "Battery Knowledge Blog", year: 2024, url: "https://www.large.net/news/6fu43r1.html" }
        ]
      }
    },
    "z-folding": {
      "fold-position-error": {
        sources: [
          { title: "Z-folding, a technique that ensures the safety of SK Innovation's batteries", authors: "Ask Inno Global", journal: "Technical Article", year: 2024, url: "https://askinno.com/global/archives/6216" },
          { title: "Representation of stacking, z-folding and winding processes", authors: "ResearchGate", journal: "Technical Diagram", year: 2024, url: "https://www.researchgate.net/figure/Representation-of-stacking-left-z-folding-middle-and-winding-processes-right-for_fig4_306242952" }
        ]
      },
      "misalignment": {
        sources: [
          { title: "Modeling machine-side influences on the Z-Folding process", authors: "Springer", journal: "Production Engineering", year: 2023, doi: "10.1007/s11740-023-01248-w", url: "https://link.springer.com/article/10.1007/s11740-023-01248-w" },
          { title: "A Better Life with Batteries - AZS (Advanced Z-Stacking)", authors: "LG Energy Solution", journal: "Battery Inside", year: 2025, url: "https://inside.lgensol.com/en/2025/03/a-better-life-with-batteries-azs-advanced-z-stacking/" }
        ]
      },
      "edge-damage": {
        sources: [
          { title: "Z-folding, a technique that ensures the safety of SK Innovation's batteries", authors: "Ask Inno Global", journal: "Technical Article", year: 2024, url: "https://askinno.com/global/archives/6216" }
        ]
      }
    }
  };

  // Add sources to defects
  if (typeof wikiData !== 'undefined' && wikiData.industries && wikiData.industries.battery) {
    const battery = wikiData.industries.battery;
    Object.keys(batterySources).forEach(processKey => {
      if (battery.processes[processKey]) {
        battery.processes[processKey].defects.forEach(defect => {
          const defectKey = defect.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
          if (batterySources[processKey][defectKey]) {
            defect.sources = batterySources[processKey][defectKey].sources;
          }
        });
      }
    });
    console.log('Battery academic sources integrated');
  }
})();