#!/bin/bash
# Automated React Native APK Builder with custom output location

set -e

# Desired APK output path
CUSTOM_APK_PATH="../dist/tourez.apk"  # Example: project-root/dist/tourez.apk

# Navigate to android folder
cd android

# Clean previous builds
./gradlew clean

# Build release APK
./gradlew assembleRelease

# Default APK location
APK_PATH="./app/build/outputs/apk/release/app-release.apk"

# Create target directory if it doesn't exist
mkdir -p "$(dirname "$CUSTOM_APK_PATH")"

# Copy APK to desired location
cp "$APK_PATH" "$CUSTOM_APK_PATH"

echo "✅ APK built successfully!"
echo "APK location: $CUSTOM_APK_PATH"
