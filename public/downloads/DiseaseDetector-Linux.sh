#!/usr/bin/env bash
set -e
APP_URL="https://crop-whisperer-care-compass.lovable.app/"
ICON_DIR="$HOME/.local/share/icons"
APP_DIR="$HOME/.local/share/applications"
mkdir -p "$ICON_DIR" "$APP_DIR"

# Download icon if curl is available
if command -v curl >/dev/null 2>&1; then
  curl -fsSL "https://crop-whisperer-care-compass.lovable.app/favicon.ico" -o "$ICON_DIR/disease-detector.ico" || true
fi

BROWSER=""
for bin in google-chrome chromium chromium-browser microsoft-edge brave-browser; do
  if command -v "$bin" >/dev/null 2>&1; then
    BROWSER="$bin"
    break
  fi
done

if [ -n "$BROWSER" ]; then
  EXEC_CMD="$BROWSER --app=$APP_URL"
else
  EXEC_CMD="xdg-open $APP_URL"
fi

cat > "$APP_DIR/disease-detector.desktop" <<EOF
[Desktop Entry]
Name=Disease Detector
Comment=AI Crop Disease Detection for Farmers
Exec=$EXEC_CMD
Icon=$ICON_DIR/disease-detector.ico
Terminal=false
Type=Application
Categories=Utility;Science;
EOF

chmod +x "$APP_DIR/disease-detector.desktop"
echo "Disease Detector installed to your Applications menu!"
