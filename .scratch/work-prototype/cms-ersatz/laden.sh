#!/bin/sh
# Lädt die öffentlichen Seitendaten aller Work-Projekte sowie /work und /photos.
cd "$(dirname "$0")/daten" || exit 1
hole() { curl -sf -m 30 -o "$(echo "$1" | tr / _).json" "https://davidhellmann.com/$1/__data.json" || echo "fehlt: $1"; }
hole work
hole photos
for slug in $(grep -o '"work/[a-z0-9-]*"' work.json | tr -d '"' | sort -u); do hole "$slug"; done
