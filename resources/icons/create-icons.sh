#!/bin/bash
# This script creates placeholder SVG icons for the extension
# You can replace these with your own custom icons

# Create a simple book icon SVG
cat > icon-48.svg << 'SVGEOF'
<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="8" width="28" height="32" rx="2" fill="#007AFF"/>
  <rect x="14" y="12" width="20" height="2" rx="1" fill="white"/>
  <rect x="14" y="18" width="16" height="2" rx="1" fill="white"/>
  <rect x="14" y="24" width="18" height="2" rx="1" fill="white"/>
  <rect x="14" y="30" width="14" height="2" rx="1" fill="white"/>
</svg>
SVGEOF

echo "Icon template created! Replace with your own icons for production."
