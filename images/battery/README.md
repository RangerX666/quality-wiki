# Battery Defect Images Dataset

## Overview

This directory contains **synthetic battery defect images** generated for educational and training purposes, along with reference images from public sources.

**Location:** `/home/node/openclaw/quality-wiki/images/battery/`

## Images Generated

### Total Count: 48 synthetic defect images + 3 reference photos

### Process Categories Covered:

1. **Coating (10 defect types, 17 images)**
   - Pinholes (3 images)
   - Agglomerates (3 images)
   - Stripes (2 images)
   - Mud-cracks (2 images)
   - Coating-cracks (2 images)
   - Edge-defects (2 images)
   - Contamination (3 images)

2. **Calender (2 defect types, 6 images)**
   - Edge-wrinkles (3 images)
   - Delamination (3 images)

3. **Slitter (1 defect type, 3 images)**
   - Burrs (3 images)

4. **Stacking (2 defect types, 6 images)**
   - Misalignment (3 images)
   - Foreign-particles (3 images)

5. **Winding (2 defect types, 5 images)**
   - Wrinkles (3 images)
   - Delamination (2 images)

6. **Notching (2 defect types, 4 images)**
   - Burrs (2 images)
   - Position-error (2 images)

7. **Z-Folding (2 defect types, 4 images)**
   - Misalignment (2 images)
   - Delamination (2 images)

### Reference Images (3 photos)
- battery_pexels_01.jpg (60KB)
- battery_pexels_02.jpg (25KB)
- battery_pexels_03.jpg (58KB)

**Source:** Pexels (pexels.com)
**License:** Pexels License (Free for commercial and non-commercial use)

## File Naming Convention

```
{process}_{defect}_{number}.png

Examples:
- coating_pinholes_1.png
- slitter_burrs_3.png
- winding_delamination_2.png
```

## Attribution

### Synthetic Images
- **Source:** Generated using Node.js Canvas API
- **License:** MIT
- **Purpose:** Educational/Training use
- **Note:** These are simulated defects and do not represent actual manufacturing defects

### External Sources Referenced

1. **CoatingVision Dataset**
   - URL: https://doi.org/10.6084/m9.figshare.29260121.v1
   - Article: https://www.nature.com/articles/s41597-025-06419-1
   - Authors: Sampath et al., Nature Scientific Data 2025
   - License: CC BY 4.0
   - Description: Comprehensive coating defect dataset for manufacturing

2. **MDPI Journals**
   - Batteries: https://www.mdpi.com/journal/batteries
   - Processes: https://www.mdpi.com/journal/processes
   - Energies: https://www.mdpi.com/journal/energies
   - License: CC BY 4.0

3. **Pexels Reference Images**
   - URL: https://www.pexels.com
   - License: Pexels License
   - Terms: Free for commercial and non-commercial use, no attribution required

## Technical Details

### Image Specifications
- **Format:** PNG (synthetic), JPG (reference)
- **Dimensions:** 800x600 pixels
- **File Size:** 80KB - 160KB per image
- **Color Space:** RGB

### Generation Method
Synthetic images were generated using Node.js with the `canvas` library:
- Base electrode surface texture
- Defect overlays using geometric primitives
- Random variations for each image instance

### Script Files
- `generate_defects.js` - Image generation script
- `generate_defects.py` - Python alternative (requires Pillow)

## Usage Guidelines

### For Educational Purposes
These synthetic images can be used for:
- Training defect classification models
- UI/UX development for quality control systems
- Educational materials about battery manufacturing

### For Production Use
For actual production systems, source real images from:
1. **CoatingVision Dataset** (Figshare) - Real coating defect images
2. **Industry partnerships** - Collaborate with battery manufacturers
3. **Academic papers** - MDPI journals with CC BY 4.0 licensing
4. **In-house capture** - Set up imaging systems in manufacturing facilities

## Limitations

### Synthetic Images
- Do not capture real material properties
- Simplified representations of actual defects
- May not represent true defect distributions
- Not suitable for final production model training without real data

### Access Challenges Encountered
During the download attempt, the following sources were inaccessible due to:
- Cloudflare protection on MDPI articles
- Authentication requirements for ScienceDirect
- Rate limiting on ResearchGate
- Browser automation restrictions

## Recommendations for Real Data Acquisition

1. **Download CoatingVision Dataset directly:**
   ```bash
   # Dataset available at:
   # https://doi.org/10.6084/m9.figshare.29260121.v1
   # Look for: CoatingVision.zip
   ```

2. **Access MDPI papers via institutional access:**
   - Use university library access
   - Download figures from open-access articles
   - Contact authors for original image files

3. **Partner with manufacturers:**
   - Battery cell manufacturers (CATL, BYD, Panasonic, etc.)
   - Equipment manufacturers (Wuxi Lead, Shenzhen Yinghe, etc.)
   - Often willing to collaborate on quality control research

4. **Build in-house dataset:**
   - Set up line scan cameras on coating lines
   - Use high-resolution microscopes for defect analysis
   - Label defects with experienced operators

## Image Map

Full attribution and metadata available in `image-map.json`

## Contact & Updates

- Generated: 2026-03-11
- For updates or additional defect types, modify `generate_defects.js`

---

**Disclaimer:** These images are provided as-is for educational purposes. Always validate with real manufacturing data before deploying quality control systems.
