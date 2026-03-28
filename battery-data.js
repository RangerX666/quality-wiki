// Battery Industry Data with Images
const batteryData = {
  "battery": {
    "name": "Battery Manufacturing",
    "icon": "🔋",
    "description": "Quality defects in lithium-ion battery electrode production",
    "processes": {
      "coating": {
        "name": "Coating",
        "parameters": ["Coating Weight", "Thickness", "Uniformity", "Adhesion", "Porosity"],
        "defects": [
          {
            "name": "Pinholes",
            "frequency": "high",
            "description": "Small voids in coating layer caused by air bubbles opening up in the coating gap",
            "magnitude": "100μm - 2mm diameter",
            "causes": ["Air bubbles", "Contamination", "High viscosity"],
            "images": [
              {
                "url": "https://www.mdpi.com/batteries/batteries-09-00111/article_deploy/html/images/batteries-09-00111-g003f.png",
                "source": "MDPI Batteries 2023",
                "authors": "Krohn et al., Fraunhofer IISB",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Agglomerates",
            "frequency": "high",
            "description": "Coarse accumulation of active material due to uneven slurry mixing",
            "magnitude": "0.5-5mm clusters",
            "causes": ["Poor mixing", "Dried slurry", "Container wall deposits"],
            "images": [
              {
                "url": "https://www.mdpi.com/batteries/batteries-09-00111/article_deploy/html/images/batteries-09-00111-g003a.png",
                "source": "MDPI Batteries 2023",
                "authors": "Krohn et al., Fraunhofer IISB",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Stripes",
            "frequency": "high",
            "description": "Longitudinal coating variations caused by die lip damage or foreign objects",
            "magnitude": "Continuous lines",
            "causes": ["Die lip damage", "Foreign objects", "Gap blockage"],
            "images": [
              {
                "url": "https://www.mdpi.com/batteries/batteries-09-00111/article_deploy/html/images/batteries-09-00111-g003h.png",
                "source": "MDPI Batteries 2023",
                "authors": "Krohn et al., Fraunhofer IISB",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Mud Cracks",
            "frequency": "medium",
            "description": "Network pattern cracks resembling dried mud from fast/uneven drying",
            "magnitude": "Network pattern",
            "causes": ["Fast drying", "High solids", "Poor binder"],
            "images": [
              {
                "url": "https://www.mdpi.com/batteries/batteries-09-00111/article_deploy/html/images/batteries-09-00111-g003e.png",
                "source": "MDPI Batteries 2023",
                "authors": "Krohn et al., Fraunhofer IISB",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Coating Cracks",
            "frequency": "medium",
            "description": "Mechanical cracks from stress or insufficient drying",
            "magnitude": "Random cracks",
            "causes": ["Stress", "Thickness", "Drying"],
            "images": [
              {
                "url": "https://www.mdpi.com/batteries/batteries-09-00111/article_deploy/html/images/batteries-09-00111-g003b.png",
                "source": "MDPI Batteries 2023",
                "authors": "Krohn et al., Fraunhofer IISB",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Edge Defects",
            "frequency": "high",
            "description": "Heavy edge elevation from surface tension and flow dynamics",
            "magnitude": "Edge elevation",
            "causes": ["Heavy edge", "Flow dynamics", "Surface tension"],
            "images": [
              {
                "url": "https://www.mdpi.com/batteries/batteries-09-00111/article_deploy/html/images/batteries-09-00111-g007.png",
                "source": "MDPI Batteries 2023",
                "authors": "Krohn et al., Fraunhofer IISB",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Slip",
            "frequency": "medium",
            "description": "Coating movement after application due to low adhesion",
            "magnitude": "Localized shift",
            "causes": ["Low adhesion", "Viscosity", "Tension"],
            "images": [
              {
                "url": "https://www.mdpi.com/batteries/batteries-09-00111/article_deploy/html/images/batteries-09-00111-g003g.png",
                "source": "MDPI Batteries 2023",
                "authors": "Krohn et al., Fraunhofer IISB",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Contamination",
            "frequency": "medium",
            "description": "Foreign particles embedded in coating",
            "magnitude": "Embedded particles",
            "causes": ["Environment", "Raw materials", "Equipment"],
            "images": [
              {
                "url": "https://www.mdpi.com/batteries/batteries-09-00111/article_deploy/html/images/batteries-09-00111-g003c.png",
                "source": "MDPI Batteries 2023",
                "authors": "Krohn et al., Fraunhofer IISB",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Thickness Variation",
            "frequency": "high",
            "description": "Uneven coating thickness across web",
            "magnitude": "±5-20% deviation",
            "causes": ["Die gap", "Speed", "Pressure"],
            "images": []
          },
          {
            "name": "Chatter",
            "frequency": "low",
            "description": "Regular coating disturbances from vibration",
            "magnitude": "Periodic pattern",
            "causes": ["Vibration", "Speed", "Gap"],
            "images": []
          }
        ]
      },
      "calender": {
        "name": "Calender",
        "parameters": ["Thickness", "Density", "Porosity", "Line Load", "Temperature"],
        "defects": [
          {
            "name": "Edge Wrinkles",
            "frequency": "high",
            "description": "Wrinkles at coating edges from differential deformation between foil and coating",
            "magnitude": "Edge deformation",
            "causes": ["Tension", "Pressure", "Speed"],
            "images": [
              {
                "url": "https://www.mdpi.com/2227-9717/9/11/2009/article_deploy/html/images/processes-09-02009-g003a.png",
                "source": "MDPI Processes 2021",
                "authors": "Dörfler et al.",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Ear Fracture",
            "frequency": "medium",
            "description": "Cracks at electrode ears from excessive elongation",
            "magnitude": "Localized cracks",
            "causes": ["Stress", "Thickness", "Material"],
            "images": [
              {
                "url": "https://www.mdpi.com/2227-9717/9/11/2009/article_deploy/html/images/processes-09-02009-g005.png",
                "source": "MDPI Processes 2021",
                "authors": "Dörfler et al.",
                "license": "CC BY 4.0"
              }
            ]
          },
          {
            "name": "Spring Back",
            "frequency": "high",
            "description": "Thickness recovery after pressure release due to elastic deformation",
            "magnitude": "5-15% recovery",
            "causes": ["Elasticity", "Pressure", "Temperature"],
            "images": []
          },
          {
            "name": "Delamination",
            "frequency": "medium",
            "description": "Coating separation from current collector due to stress",
            "magnitude": "Layer separation",
            "causes": ["Stress", "Pressure", "Adhesion"],
            "images": []
          },
          {
            "name": "Thickness Variation",
            "frequency": "high",
            "description": "Uneven calendered thickness",
            "magnitude": "±3-10%",
            "causes": ["Pressure", "Temperature", "Speed"],
            "images": []
          },
          {
            "name": "Porosity Loss",
            "frequency": "medium",
            "description": "Excessive pore closure from over-calendering",
            "magnitude": "Porosity reduction",
            "causes": ["High pressure", "Low temperature", "Over-calendering"],
            "images": []
          },
          {
            "name": "Foil Damage",
            "frequency": "low",
            "description": "Current collector deformation",
            "magnitude": "Surface damage",
            "causes": ["High pressure", "Contamination", "Alignment"],
            "images": []
          }
        ]
      },
      "slitter": {
        "name": "Slitter",
        "parameters": ["Edge Quality", "Burrs", "Width", "Straightness", "Tension"],
        "defects": [
          {
            "name": "Burrs",
            "frequency": "high",
            "description": "Metal protrusions on edges from dull blades",
            "magnitude": "5-50μm",
            "causes": ["Dull blades", "Speed", "Pressure"],
            "images": []
          },
          {
            "name": "Wave Edge",
            "frequency": "medium",
            "description": "Wavy cut edges from tension or blade issues",
            "magnitude": "1-3mm amplitude",
            "causes": ["Tension", "Blade condition", "Material"],
            "images": []
          },
          {
            "name": "Width Variation",
            "frequency": "high",
            "description": "Inconsistent slit width",
            "magnitude": "±0.1-0.5mm",
            "causes": ["Guide", "Tension", "Blade position"],
            "images": []
          },
          {
            "name": "Diagonal Cut",
            "frequency": "medium",
            "description": "Non-square edge cut",
            "magnitude": "Angle deviation",
            "causes": ["Blade alignment", "Tension", "Guide"],
            "images": []
          },
          {
            "name": "Loose Material",
            "frequency": "high",
            "description": "Detached coating at edge from poor adhesion",
            "magnitude": "Edge debris",
            "causes": ["Blade sharpness", "Cohesion", "Speed"],
            "images": []
          },
          {
            "name": "Foil Exposure",
            "frequency": "medium",
            "description": "Uncoated edge areas",
            "magnitude": "Edge coating loss",
            "causes": ["Cut quality", "Adhesion", "Handling"],
            "images": []
          },
          {
            "name": "Contamination",
            "frequency": "medium",
            "description": "Foreign material on edges",
            "magnitude": "Surface debris",
            "causes": ["Environment", "Static", "Handling"],
            "images": []
          },
          {
            "name": "Edge Crack",
            "frequency": "medium",
            "description": "Cracks starting from edges",
            "magnitude": "Edge defects",
            "causes": ["Stress", "Cut quality", "Material"],
            "images": []
          }
        ]
      },
      "notching": {
        "name": "Notching",
        "parameters": ["Notch Position", "Depth", "Width", "Burrs", "Shape"],
        "defects": [
          {
            "name": "Position Error",
            "frequency": "high",
            "description": "Notch at wrong location",
            "magnitude": "±0.5-2mm",
            "causes": ["Registration", "Speed", "Sensor"],
            "images": []
          },
          {
            "name": "Dimensional Error",
            "frequency": "high",
            "description": "Incorrect notch size",
            "magnitude": "±5-15%",
            "causes": ["Tool wear", "Pressure", "Setup"],
            "images": []
          },
          {
            "name": "Burrs",
            "frequency": "high",
            "description": "Metal protrusions at notch",
            "magnitude": "10-100μm",
            "causes": ["Tool sharpness", "Speed", "Material"],
            "images": []
          },
          {
            "name": "Shape Distortion",
            "frequency": "medium",
            "description": "Notch not to specification",
            "magnitude": "Geometry error",
            "causes": ["Tool condition", "Pressure", "Speed"],
            "images": []
          },
          {
            "name": "Residual Chips",
            "frequency": "medium",
            "description": "Remaining material in notch",
            "magnitude": "Small particles",
            "causes": ["Cutting", "Cleaning", "Tool"],
            "images": []
          },
          {
            "name": "Edge Delamination",
            "frequency": "low",
            "description": "Coating separation at notch",
            "magnitude": "Local separation",
            "causes": ["Cutting stress", "Adhesion", "Tool"],
            "images": []
          }
        ]
      },
      "stacking": {
        "name": "Stacking",
        "parameters": ["Alignment", "Flatness", "Pressure", "Position", "Damage"],
        "defects": [
          {
            "name": "Misalignment",
            "frequency": "high",
            "description": "Layers not properly aligned",
            "magnitude": "±0.1-1mm",
            "causes": ["Guide", "Vision", "Speed"],
            "images": []
          },
          {
            "name": "Foreign Particles",
            "frequency": "medium",
            "description": "Contamination between layers",
            "magnitude": "Particles",
            "causes": ["Environment", "Handling", "Material"],
            "images": []
          },
          {
            "name": "Damage",
            "frequency": "medium",
            "description": "Mechanical damage to electrodes",
            "magnitude": "Surface defects",
            "causes": ["Handling", "Pressure", "Tooling"],
            "images": []
          },
          {
            "name": "Bending",
            "frequency": "medium",
            "description": "Curved or warped electrodes",
            "magnitude": "Deviation from flat",
            "causes": ["Stress", "Thickness", "Handling"],
            "images": []
          },
          {
            "name": "Missing Layer",
            "frequency": "low",
            "description": "Absent anode or cathode",
            "magnitude": "Complete missing",
            "causes": ["Feed", "Detection", "Process"],
            "images": []
          },
          {
            "name": "Separator Wrinkles",
            "frequency": "medium",
            "description": "Creases in separator",
            "magnitude": "Surface folds",
            "causes": ["Tension", "Handling", "Material"],
            "images": []
          }
        ]
      },
      "winding": {
        "name": "Winding",
        "parameters": ["Tension", "Alignment", "Cylindricity", "Interlayer Distance"],
        "defects": [
          {
            "name": "Edge Misalignment",
            "frequency": "high",
            "description": "Layers shift during winding from tension variation",
            "magnitude": "±0.1-2mm",
            "causes": ["Tension", "Guide", "Speed"],
            "images": []
          },
          {
            "name": "Telescoping",
            "frequency": "medium",
            "description": "Layer offset in wound stack from tension variation",
            "magnitude": "Edge offset",
            "causes": ["Tension variation", "Alignment", "Speed"],
            "images": []
          },
          {
            "name": "Loose Winding",
            "frequency": "medium",
            "description": "Insufficient tension",
            "magnitude": "Soft winding",
            "causes": ["Low tension", "Speed", "Material"],
            "images": []
          },
          {
            "name": "Over-Tension",
            "frequency": "medium",
            "description": "Excessive tension damage",
            "magnitude": "Deformation",
            "causes": ["High tension", "Speed", "Diameter"],
            "images": []
          },
          {
            "name": "Wrinkles",
            "frequency": "medium",
            "description": "Creases in layers from tension issues",
            "magnitude": "Surface folds",
            "causes": ["Tension", "Material", "Speed"],
            "images": []
          },
          {
            "name": "Core Misalignment",
            "frequency": "low",
            "description": "Off-center winding",
            "magnitude": "Center offset",
            "causes": ["Setup", "Core", "Tension"],
            "images": []
          },
          {
            "name": "Separator Damage",
            "frequency": "low",
            "description": "Tears or punctures",
            "magnitude": "Physical damage",
            "causes": ["Tension", "Edge", "Handling"],
            "images": []
          }
        ]
      },
      "z-folding": {
        "name": "Z-Folding",
        "parameters": ["Fold Position", "Crease Quality", "Alignment", "Stack Height"],
        "defects": [
          {
            "name": "Fold Position Error",
            "frequency": "high",
            "description": "Fold at wrong location",
            "magnitude": "±0.5-2mm",
            "causes": ["Length control", "Speed", "Sensor"],
            "images": []
          },
          {
            "name": "Poor Crease",
            "frequency": "medium",
            "description": "Weak or irregular fold",
            "magnitude": "Crease quality",
            "causes": ["Pressure", "Tooling", "Speed"],
            "images": []
          },
          {
            "name": "Misalignment",
            "frequency": "high",
            "description": "Layers not aligned",
            "magnitude": "±0.5-2mm",
            "causes": ["Guide", "Speed", "Tension"],
            "images": []
          },
          {
            "name": "Stack Irregularity",
            "frequency": "medium",
            "description": "Uneven stack height",
            "magnitude": "Height variation",
            "causes": ["Tension", "Folding", "Material"],
            "images": []
          },
          {
            "name": "Delamination",
            "frequency": "low",
            "description": "Coating separation at fold",
            "magnitude": "Edge separation",
            "causes": ["Folding stress", "Adhesion", "Thickness"],
            "images": []
          },
          {
            "name": "Edge Damage",
            "frequency": "medium",
            "description": "Crushed or torn edges",
            "magnitude": "Edge defects",
            "causes": ["Handling", "Folding", "Tooling"],
            "images": []
          }
        ]
      }
    }
  }
};

// Merge with wikiData if it exists
if (typeof wikiData !== 'undefined') {
  wikiData.industries.battery = batteryData.battery;
}
