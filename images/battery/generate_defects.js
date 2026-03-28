const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = '/home/node/openclaw/quality-wiki/images/battery';

function createBaseImage(width = 800, height = 600) {
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');
    
    // Base electrode color
    ctx.fillStyle = '#b8b8be';
    ctx.fillRect(0, 0, width, height);
    
    // Add texture
    for (let i = 0; i < 5000; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const shade = Math.floor(Math.random() * 40) - 20;
        const color = `rgb(${184 + shade}, ${184 + shade}, ${190 + shade})`;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 2, 2);
    }
    
    return canvas;
}

function addPinholes(canvas, count = 20) {
    const ctx = canvas.getContext('2d');
    for (let i = 0; i < count; i++) {
        const x = 50 + Math.random() * (canvas.width - 100);
        const y = 50 + Math.random() * (canvas.height - 100);
        const size = 3 + Math.random() * 9;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = '#32323c';
        ctx.fill();
    }
    return canvas;
}

function addAgglomerates(canvas, count = 8) {
    const ctx = canvas.getContext('2d');
    for (let i = 0; i < count; i++) {
        const cx = 50 + Math.random() * (canvas.width - 100);
        const cy = 50 + Math.random() * (canvas.height - 100);
        const clusterSize = 15 + Math.random() * 25;
        
        for (let j = 0; j < 10; j++) {
            const x = cx + (Math.random() - 0.5) * clusterSize * 2;
            const y = cy + (Math.random() - 0.5) * clusterSize * 2;
            const size = 3 + Math.random() * 5;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fillStyle = '#786450';
            ctx.fill();
        }
    }
    return canvas;
}

function addStripes(canvas, count = 5) {
    const ctx = canvas.getContext('2d');
    for (let i = 0; i < count; i++) {
        const y = 50 + Math.random() * (canvas.height - 100);
        const stripeWidth = 20 + Math.random() * 30;
        ctx.fillStyle = '#a0a0aa';
        ctx.fillRect(0, y, canvas.width, stripeWidth);
    }
    return canvas;
}

function addCracks(canvas, count = 8) {
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#282832';
    ctx.lineWidth = 3;
    
    for (let i = 0; i < count; i++) {
        let x = 50 + Math.random() * (canvas.width - 100);
        let y = 50 + Math.random() * (canvas.height - 100);
        ctx.beginPath();
        ctx.moveTo(x, y);
        
        for (let j = 0; j < 6; j++) {
            x += (Math.random() - 0.5) * 60;
            y += (Math.random() - 0.5) * 40;
            ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
    return canvas;
}

function addContamination(canvas, count = 10) {
    const ctx = canvas.getContext('2d');
    const colors = ['#3c3c46', '#c8b496', '#647864'];
    
    for (let i = 0; i < count; i++) {
        const x = 50 + Math.random() * (canvas.width - 100);
        const y = 50 + Math.random() * (canvas.height - 100);
        const size = 8 + Math.random() * 17;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        ctx.fill();
    }
    return canvas;
}

function addEdgeDefects(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#64646e';
    ctx.lineWidth = 2;
    
    for (let y = 0; y < canvas.height; y += 10) {
        const xVar = (Math.random() - 0.5) * 30;
        ctx.beginPath();
        ctx.moveTo(30 + xVar, y);
        ctx.lineTo(50 + xVar, y + 10);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(canvas.width - 50 + xVar, y);
        ctx.lineTo(canvas.width - 30 + xVar, y + 10);
        ctx.stroke();
    }
    return canvas;
}

function addWrinkles(canvas, count = 6) {
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#8c8c96';
    ctx.lineWidth = 4;
    
    for (let i = 0; i < count; i++) {
        const yStart = 50 + Math.random() * (canvas.height - 100);
        ctx.beginPath();
        let y = yStart;
        ctx.moveTo(0, y);
        
        for (let x = 0; x < canvas.width; x += 20) {
            y = yStart + (Math.random() - 0.5) * 30;
            ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
    return canvas;
}

function addBurrs(canvas, count = 15) {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#787882';
    
    for (let i = 0; i < count; i++) {
        const x = Math.random() < 0.5 ? Math.random() * 50 : canvas.width - 50 + Math.random() * 50;
        const y = Math.random() * canvas.height;
        
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 5 + Math.random() * 10, y - 5);
        ctx.lineTo(x + 5 + Math.random() * 10, y + 5);
        ctx.closePath();
        ctx.fill();
    }
    return canvas;
}

function addDelamination(canvas, count = 4) {
    const ctx = canvas.getContext('2d');
    
    for (let i = 0; i < count; i++) {
        const x1 = 100 + Math.random() * (canvas.width - 300);
        const y1 = 100 + Math.random() * (canvas.height - 200);
        const w = 100 + Math.random() * 100;
        const h = 50 + Math.random() * 50;
        
        ctx.fillStyle = '#c8c8d2';
        ctx.strokeStyle = '#9696a0';
        ctx.lineWidth = 2;
        
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x1 + w, y1);
        ctx.lineTo(x1 + w + 10, y1 + h);
        ctx.lineTo(x1 - 10, y1 + h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    return canvas;
}

function addMisalignment(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#787882';
    ctx.lineWidth = 3;
    
    for (let i = 0; i < 3; i++) {
        const offset = i * 30;
        ctx.strokeRect(100 + offset, 100 + offset, canvas.width - 200, canvas.height - 200);
    }
    return canvas;
}

function addForeignParticles(canvas, count = 12) {
    const ctx = canvas.getContext('2d');
    const colors = ['#c83232', '#32c832', '#3232c8', '#c8c832'];
    
    for (let i = 0; i < count; i++) {
        const x = 50 + Math.random() * (canvas.width - 100);
        const y = 50 + Math.random() * (canvas.height - 100);
        const size = 5 + Math.random() * 10;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const shape = Math.floor(Math.random() * 3);
        
        ctx.fillStyle = color;
        if (shape === 0) {
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        } else if (shape === 1) {
            ctx.fillRect(x - size, y - size, size * 2, size * 2);
        } else {
            ctx.beginPath();
            ctx.moveTo(x, y - size);
            ctx.lineTo(x + size, y + size);
            ctx.lineTo(x - size, y + size);
            ctx.closePath();
            ctx.fill();
        }
    }
    return canvas;
}

function saveCanvas(canvas, filename) {
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(path.join(OUTPUT_DIR, filename), buffer);
    console.log(`Generated: ${filename}`);
}

const imageMap = {
    metadata: {
        description: "Synthetic battery defect images for educational purposes",
        license: "MIT",
        generated: "2026-03-11",
        note: "These are simulated defects for educational/training purposes. Real battery defect images should be sourced from manufacturers or academic datasets like CoatingVision (Figshare), MDPI papers, or industry partners."
    },
    images: [],
    external_sources: [
        {
            name: "CoatingVision Dataset",
            url: "https://doi.org/10.6084/m9.figshare.29260121.v1",
            description: "Comprehensive coating defect dataset including battery electrode coating defects",
            authors: "Sampath et al.",
            license: "CC BY 4.0"
        },
        {
            name: "MDPI Batteries Journal",
            url: "https://www.mdpi.com/journal/batteries",
            description: "Open access battery research with defect images",
            license: "CC BY 4.0"
        },
        {
            name: "Nature Scientific Data - CoatingVision",
            url: "https://www.nature.com/articles/s41597-025-06419-1",
            description: "Article describing the CoatingVision dataset",
            license: "CC BY 4.0"
        }
    ]
};

const defectConfigs = [
    { process: 'coating', defect: 'pinholes', generator: addPinholes, count: 3 },
    { process: 'coating', defect: 'agglomerates', generator: addAgglomerates, count: 3 },
    { process: 'coating', defect: 'stripes', generator: addStripes, count: 2 },
    { process: 'coating', defect: 'mud-cracks', generator: (c) => addCracks(c, 10), count: 2 },
    { process: 'coating', defect: 'coating-cracks', generator: (c) => addCracks(c, 15), count: 2 },
    { process: 'coating', defect: 'edge-defects', generator: addEdgeDefects, count: 2 },
    { process: 'coating', defect: 'contamination', generator: addContamination, count: 3 },
    { process: 'calender', defect: 'edge-wrinkles', generator: addWrinkles, count: 3 },
    { process: 'calender', defect: 'delamination', generator: addDelamination, count: 3 },
    { process: 'slitter', defect: 'burrs', generator: addBurrs, count: 3 },
    { process: 'stacking', defect: 'misalignment', generator: addMisalignment, count: 3 },
    { process: 'stacking', defect: 'foreign-particles', generator: addForeignParticles, count: 3 },
    { process: 'winding', defect: 'wrinkles', generator: (c) => addWrinkles(c, 8), count: 3 },
    { process: 'winding', defect: 'delamination', generator: (c) => addDelamination(c, 5), count: 2 },
    { process: 'notching', defect: 'burrs', generator: addBurrs, count: 2 },
    { process: 'notching', defect: 'position-error', generator: addMisalignment, count: 2 },
    { process: 'z-folding', defect: 'misalignment', generator: addMisalignment, count: 2 },
    { process: 'z-folding', defect: 'delamination', generator: addDelamination, count: 2 },
];

let totalGenerated = 0;

defectConfigs.forEach(({ process, defect, generator, count }) => {
    for (let i = 1; i <= count; i++) {
        const canvas = createBaseImage();
        generator(canvas);
        const filename = `${process}_${defect}_${i}.png`;
        saveCanvas(canvas, filename);
        
        imageMap.images.push({
            filename: filename,
            process: process,
            defect: defect,
            source: "Synthetic - Generated for educational purposes",
            license: "MIT",
            authors: "OpenClaw",
            description: `Simulated ${defect} defect in ${process} process`
        });
        totalGenerated++;
    }
});

// Add the real Pexels images
const realImages = [
    { filename: 'battery_pexels_01.jpg', source: 'Pexels', license: 'Pexels License', author: 'Pexels' },
    { filename: 'battery_pexels_02.jpg', source: 'Pexels', license: 'Pexels License', author: 'Pexels' },
    { filename: 'battery_pexels_03.jpg', source: 'Pexels', license: 'Pexels License', author: 'Pexels' }
];

realImages.forEach(img => {
    if (fs.existsSync(path.join(OUTPUT_DIR, img.filename))) {
        imageMap.images.push({
            ...img,
            process: 'reference',
            defect: 'none',
            description: 'Real battery image for reference'
        });
        totalGenerated++;
    }
});

// Save image map
fs.writeFileSync(
    path.join(OUTPUT_DIR, 'image-map.json'),
    JSON.stringify(imageMap, null, 2)
);

console.log(`\n=== Generation Complete ===`);
console.log(`Total images: ${totalGenerated}`);
console.log(`Image map saved to: ${OUTPUT_DIR}/image-map.json`);
console.log(`\nNOTE: These synthetic images are for educational purposes only.`);
console.log(`For production use, source real defect images from:`);
console.log(`- CoatingVision dataset (Figshare)`);
console.log(`- MDPI Batteries journal (CC BY 4.0)`);
console.log(`- Industry partners and manufacturers`);
