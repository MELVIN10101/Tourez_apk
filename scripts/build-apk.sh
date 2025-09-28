#!/bin/bash

# Tourez App - APK Build Script
# This script builds an APK for the Tourez travel app

echo "🚀 Starting Tourez App APK Build Process..."

# Check if EAS CLI is installed
if ! command -v eas &> /dev/null; then
    echo "❌ EAS CLI not found. Installing..."
    npm install -g eas-cli
fi

# Check if user is logged in to EAS
echo "🔐 Checking EAS authentication..."
if ! eas whoami &> /dev/null; then
    echo "Please login to EAS:"
    eas login
fi

# Build APK
echo "📱 Building APK for Android..."
eas build --platform android --profile preview --non-interactive

echo "✅ Build process completed!"
echo "📥 Check your Expo dashboard for the download link."
echo "🔗 Or run 'eas build:list' to see all builds."
