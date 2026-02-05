#!/bin/bash

# ClawOps Dashboard - Quick Deploy Script
# Usage: ./deploy.sh

set -e

echo "🚀 ClawOps Dashboard - Deploy to Cloudflare Pages"
echo "=================================================="
echo ""

# Check if wrangler is installed
if ! command -v wrangler &> /dev/null; then
    echo "❌ Wrangler not found. Installing..."
    npm install -g wrangler
    echo "✅ Wrangler installed!"
    echo ""
fi

# Check if logged in
echo "🔐 Checking Cloudflare authentication..."
if ! wrangler whoami &> /dev/null; then
    echo "⚠️  Not logged in to Cloudflare. Please login:"
    echo ""
    wrangler login
    echo ""
fi

# Build the project
echo "🏗️  Building project..."
npm run build
echo "✅ Build complete!"
echo ""

# Deploy to Cloudflare Pages
echo "☁️  Deploying to Cloudflare Pages..."
wrangler pages deploy out --project-name=clawops-dashboard

echo ""
echo "🎉 Deployment complete!"
echo ""
echo "Your dashboard is now live!"
echo "Visit: https://clawops-dashboard.pages.dev"
echo ""
echo "To update in the future, just run: ./deploy.sh"
echo ""
