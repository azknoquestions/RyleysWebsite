#!/bin/bash

# Serenity Skin Studio - Deployment Script
# This script helps with basic deployment tasks

echo "🌿 Serenity Skin Studio - Deployment Helper"
echo "=========================================="

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: Please run this script from the website directory"
    exit 1
fi

echo "✅ Website files found"

# Function to validate HTML
validate_html() {
    echo "🔍 Validating HTML structure..."
    if command -v tidy >/dev/null 2>&1; then
        tidy -q -e index.html
        if [ $? -eq 0 ]; then
            echo "✅ HTML validation passed"
        else
            echo "⚠️  HTML validation warnings (check output above)"
        fi
    else
        echo "ℹ️  HTML Tidy not installed, skipping validation"
    fi
}

# Function to check file permissions
check_permissions() {
    echo "🔐 Checking file permissions..."
    
    # Make sure files are readable
    chmod 644 *.html *.css *.js *.md 2>/dev/null
    chmod 644 assets/* 2>/dev/null
    
    # Make PHP files executable if they exist
    if [ -f "contact-handler.php" ]; then
        chmod 644 contact-handler.php
        echo "✅ PHP handler permissions set"
    fi
    
    echo "✅ File permissions configured"
}

# Function to optimize images (if tools are available)
optimize_images() {
    echo "🖼️  Checking for image optimization..."
    
    if command -v imageoptim >/dev/null 2>&1; then
        echo "🔧 Optimizing images with ImageOptim..."
        find assets/ -name "*.jpg" -o -name "*.png" -o -name "*.jpeg" | xargs imageoptim
        echo "✅ Images optimized"
    elif command -v jpegoptim >/dev/null 2>&1 && command -v optipng >/dev/null 2>&1; then
        echo "🔧 Optimizing images..."
        find assets/ -name "*.jpg" -o -name "*.jpeg" | xargs jpegoptim --strip-all
        find assets/ -name "*.png" | xargs optipng -o7
        echo "✅ Images optimized"
    else
        echo "ℹ️  Image optimization tools not found, skipping"
    fi
}

# Function to create zip for upload
create_zip() {
    echo "📦 Creating deployment package..."
    
    # Create a clean zip file
    zip -r "serenity-skin-studio-$(date +%Y%m%d).zip" \
        index.html \
        styles.css \
        script.js \
        assets/ \
        *.php \
        README.md \
        -x "*.DS_Store" "*/.DS_Store" "*.git*" "*.sh"
    
    echo "✅ Deployment package created: serenity-skin-studio-$(date +%Y%m%d).zip"
}

# Function to run local server for testing
test_local() {
    echo "🚀 Starting local test server..."
    echo "📱 Open http://localhost:8000 in your browser"
    echo "⏹️  Press Ctrl+C to stop the server"
    
    if command -v python3 >/dev/null 2>&1; then
        python3 -m http.server 8000
    elif command -v python >/dev/null 2>&1; then
        python -m SimpleHTTPServer 8000
    elif command -v php >/dev/null 2>&1; then
        php -S localhost:8000
    else
        echo "❌ No suitable server found (need Python or PHP)"
        exit 1
    fi
}

# Function to show deployment checklist
show_checklist() {
    echo "📋 Pre-Deployment Checklist:"
    echo "=========================="
    echo "□ Update business name and contact information"
    echo "□ Replace placeholder content with real information"
    echo "□ Add professional photos to assets/ directory"
    echo "□ Configure contact-handler.php with your email"
    echo "□ Test all forms and interactive elements"
    echo "□ Update meta tags for SEO"
    echo "□ Set up SSL certificate (HTTPS)"
    echo "□ Configure Google Analytics (if desired)"
    echo "□ Test on mobile devices"
    echo "□ Validate contact forms work correctly"
    echo ""
}

# Main menu
case "$1" in
    "validate")
        validate_html
        ;;
    "permissions")
        check_permissions
        ;;
    "optimize")
        optimize_images
        ;;
    "package")
        check_permissions
        optimize_images
        create_zip
        ;;
    "test")
        test_local
        ;;
    "checklist")
        show_checklist
        ;;
    *)
        echo "Usage: $0 {validate|permissions|optimize|package|test|checklist}"
        echo ""
        echo "Commands:"
        echo "  validate    - Validate HTML structure"
        echo "  permissions - Set correct file permissions"
        echo "  optimize    - Optimize images for web"
        echo "  package     - Create deployment zip file"
        echo "  test        - Start local test server"
        echo "  checklist   - Show pre-deployment checklist"
        echo ""
        echo "Quick start:"
        echo "  ./deploy.sh checklist  # Show what needs to be customized"
        echo "  ./deploy.sh test       # Test locally"
        echo "  ./deploy.sh package    # Create upload package"
        ;;
esac

