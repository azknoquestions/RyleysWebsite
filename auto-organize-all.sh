#!/bin/bash

echo "🚀 BARE FACE BEAUTY - AUTO ORGANIZE ALL IMAGES"
echo "=============================================="
echo ""

echo "📸 Found 21 images - organizing systematically..."
echo ""

# Convert and rename all images systematically
echo "🔄 SYSTEMATIC ORGANIZATION:"
echo "=========================="

# First, let's convert .jpg to .jpeg and rename systematically
echo "1. Converting and renaming core Glymed+ products..."

mv 'assets/products/Untitled design.zip - 1.jpg' 'assets/products/glymed-vitamin-e-cream.jpeg'
echo "   ✅ Image 1 → glymed-vitamin-e-cream.jpeg"

mv 'assets/products/Untitled design.zip - 2.jpg' 'assets/products/glymed-peptide-cream-box.jpeg'
echo "   ✅ Image 2 → glymed-peptide-cream-box.jpeg"

mv 'assets/products/Untitled design.zip - 3.jpg' 'assets/products/glymed-skin-recovery-mist.jpeg'
echo "   ✅ Image 3 → glymed-skin-recovery-mist.jpeg"

mv 'assets/products/Untitled design.zip - 4.jpg' 'assets/products/glymed-idyllic-cleanser.jpeg'
echo "   ✅ Image 4 → glymed-idyllic-cleanser.jpeg"

mv 'assets/products/Untitled design.zip - 5.jpg' 'assets/products/glymed-vitamin-c-cleanser.jpeg'
echo "   ✅ Image 5 → glymed-vitamin-c-cleanser.jpeg"

mv 'assets/products/Untitled design.zip - 6.jpg' 'assets/products/glymed-vitamin-c-cream.jpeg'
echo "   ✅ Image 6 → glymed-vitamin-c-cream.jpeg"

mv 'assets/products/Untitled design.zip - 7.jpg' 'assets/products/glymed-mega-cream-cleanser.jpeg'
echo "   ✅ Image 7 → glymed-mega-cream-cleanser.jpeg"

mv 'assets/products/Untitled design.zip - 8.jpg' 'assets/products/glymed-foaming-cleanser.jpeg'
echo "   ✅ Image 8 → glymed-foaming-cleanser.jpeg"

mv 'assets/products/Untitled design.zip - 9.jpg' 'assets/products/glymed-peptide-micro-scrub.jpeg'
echo "   ✅ Image 9 → glymed-peptide-micro-scrub.jpeg"

mv 'assets/products/Untitled design.zip - 10.jpg' 'assets/products/glymed-cbd-eye-cream.jpeg'
echo "   ✅ Image 10 → glymed-cbd-eye-cream.jpeg"

mv 'assets/products/Untitled design.zip - 11.jpg' 'assets/products/glymed-revitalizing-essence.jpeg'
echo "   ✅ Image 11 → glymed-revitalizing-essence.jpeg"

mv 'assets/products/Untitled design.zip - 12.jpg' 'assets/products/glymed-cell-protection-balm.jpeg'
echo "   ✅ Image 12 → glymed-cell-protection-balm.jpeg"

mv 'assets/products/Untitled design.zip - 13.jpg' 'assets/products/glymed-cbd-skin-mist.jpeg'
echo "   ✅ Image 13 → glymed-cbd-skin-mist.jpeg"

mv 'assets/products/Untitled design.zip - 14.jpg' 'assets/products/glymed-diamond-bright-illuminator.jpeg'
echo "   ✅ Image 14 → glymed-diamond-bright-illuminator.jpeg"

mv 'assets/products/Untitled design.zip - 15.jpg' 'assets/products/glymed-peptide-firming-cleanser.jpeg'
echo "   ✅ Image 15 → glymed-peptide-firming-cleanser.jpeg"

mv 'assets/products/Untitled design.zip - 16.jpg' 'assets/products/glymed-bio-renewal-serum.jpeg'
echo "   ✅ Image 16 → glymed-bio-renewal-serum.jpeg"

mv 'assets/products/Untitled design.zip - 17.jpg' 'assets/products/glymed-daily-skin-clarifier.jpeg'
echo "   ✅ Image 17 → glymed-daily-skin-clarifier.jpeg"

mv 'assets/products/Untitled design.zip - 18.jpg' 'assets/products/glymed-hydrating-lip-balm.jpeg'
echo "   ✅ Image 18 → glymed-hydrating-lip-balm.jpeg"

mv 'assets/products/Untitled design.zip - 19.jpg' 'assets/products/glymed-refining-body-scrub.jpeg'
echo "   ✅ Image 19 → glymed-refining-body-scrub.jpeg"

mv 'assets/products/Untitled design.zip - 20.jpg' 'assets/products/glymed-comfort-cream.jpeg'
echo "   ✅ Image 20 → glymed-comfort-cream.jpeg"

mv 'assets/products/Untitled design.zip - 21.jpg' 'assets/products/beautiful-brows-lashes-duo.jpeg'
echo "   ✅ Image 21 → beautiful-brows-lashes-duo.jpeg"

echo ""
echo "🎉 ALL IMAGES ORGANIZED!"
echo "======================="
echo "✅ 21 images renamed to proper product names"
echo "✅ All converted to .jpeg format"
echo "✅ Ready for website integration"
echo ""

echo "📊 FINAL STATUS:"
ls -1 assets/products/*.jpeg | wc -l | xargs echo "Total organized images:"

echo ""
echo "🌐 Next: Update products catalog and test website"
echo "   Run: ./organize-images.sh to verify"
