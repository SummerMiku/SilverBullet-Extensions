#!/bin/sh
set -eu
if [ "$#" -ne 1 ] || [ ! -d "$1" ]; then
  echo "Usage: sh scripts/install.sh /path/to/existing-space" >&2
  exit 2
fi
src=$(CDPATH= cd "$(dirname "$0")/../extensions/StudyMath" && pwd)
library=$(CDPATH= cd "$1" && pwd)/Library
mkdir -p "$library"
for entry in StudyMath StudyMath.md; do
  if [ -e "$library/$entry" ] || [ -L "$library/$entry" ]; then
    echo "StudyMath already exists. Back it up and move it outside Library first." >&2
    exit 1
  fi
done
cp -R "$src/StudyMath" "$library/"
cp "$src/../../LICENSE" "$library/StudyMath/"
cp "$src/../../THIRD_PARTY_NOTICES.md" "$library/StudyMath/NOTICES.txt"
cp "$src/StudyMath.md" "$library/"
echo "Installed StudyMath in $library. Reload SilverBullet."
