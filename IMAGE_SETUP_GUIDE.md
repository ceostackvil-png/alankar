# Variant Images Setup Guide

## Overview
The variant filter buttons now use actual image paths instead of emoji icons. Follow this guide to add your chair images.

## Folder Structure

Create this folder structure in your `public` directory:

```
public/
  └── images/
      └── variants/
          ├── mesh-high-back.png
          ├── mesh-mid-back.png
          ├── mesh-low-back.png
          ├── mesh-visitor.png
          ├── leather-high-back.png
          ├── leather-mid-back.png
          ├── leather-low-back.png
          ├── leather-visitor.png
          ├── fabric-high-back.png
          ├── fabric-mid-back.png
          ├── fabric-task-chair.png
          ├── recliner-executive.png
          ├── recliner-premium.png
          ├── recliner-standard.png
          ├── recliner-compact.png
          ├── cafe-with-arms.png
          ├── cafe-without-arms.png
          ├── cafe-bar-stool.png
          ├── cafe-bench.png
          ├── auditorium-fixed.png
          ├── auditorium-tip-up.png
          ├── auditorium-writing-pad.png
          ├── auditorium-vip.png
          ├── lounge-single.png
          ├── lounge-reclining.png
          ├── lounge-accent.png
          ├── lounge-ottoman.png
          ├── wood-classic.png
          ├── wood-modern.png
          ├── wood-carved.png
          ├── wood-minimalist.png
          ├── cabin-executive.png
          ├── cabin-manager.png
          ├── cabin-l-shape.png
          ├── cabin-u-shape.png
          ├── workstation-linear.png
          ├── workstation-cluster-4.png
          ├── workstation-cluster-6.png
          ├── workstation-benching.png
          ├── meeting-rectangular.png
          ├── meeting-oval.png
          ├── meeting-round.png
          ├── meeting-boat-shape.png
          ├── reception-straight.png
          ├── reception-curved.png
          ├── reception-l-shape.png
          ├── reception-modular.png
          ├── cafe-table-2-seater.png
          ├── cafe-table-4-seater.png
          ├── cafe-table-6-seater.png
          ├── cafe-table-bar.png
          ├── center-rectangular.png
          ├── center-round.png
          ├── center-square.png
          ├── center-nesting.png
          ├── corner-triangular.png
          ├── corner-quarter-round.png
          ├── corner-compact.png
          └── corner-storage.png
  └── Storage icons/
      ├── Pedestal (M).jpg
      ├── Tall Cabinet.jpg
      ├── Short Cabinet.jpg
      ├── Filing Cabinet.jpg
      ├── Locker (M).jpg
      ├── Open Rack.jpg
      ├── Overhead Cabinet.jpg
      ├── Shoe Rack.jpg
      ├── Pedestal (W).jpg
      ├── Tall Cabinets (W).jpg
      ├── Short Cabinets (W).jpg
      ├── Locker (W).jpg
      ├── Wall Cabinets.jpg
      ├── One Bay.jpg
      ├── Two Bay.jpg
      ├── Three Bay.jpg
      ├── Four Bay.jpg
      ├── Dressing Table.jpg
      ├── Double Door.jpg
      ├── Triple Door.jpg
      └── Four Door.jpg
  ├── Sofa icons/
  │   ├── Single Seater.jpg
  │   ├── Double Seater.jpg
  │   ├── Triple Seater.jpg
  │   ├── Swing.jpg
  │   ├── Single Seater (V).jpg
  │   ├── Double Seater (V).jpg
  │   ├── Triple Seater (V).jpg
  │   └── Four Seater (V).jpg
  ├── Institutional icons/
  │   ├── Foldable.jpg
  │   ├── Single Seat Desk.jpg
  │   ├── Double Seat Desk.jpg
  │   ├── Single Side Seating.jpg
  │   ├── Double Side Seating.jpg
  │   ├── With Shelf & Sink.jpg
  │   ├── Single Bed.jpg
  │   ├── Bunk Bed.jpg
  │   ├── Double Bed.jpg
  │   ├── Study Table.jpg
  │   ├── Kids chair.jpg
  │   └── Kids table.jpg
  └── Healthcare icons/
      ├── ICU Bed.jpg
      ├── Medical Bed.jpg
      ├── Manual Fowler.jpg
      ├── Pediatric Bed.jpg
      ├── Basic Bed.jpg
      ├── Examination Table.jpg
      ├── Gynae Examination.jpg
      ├── Labor Table.jpg
      ├── Overbed Table.jpg
      ├── Bedside Locker.jpg
      ├── Blood Donation.jpg
      ├── Doctor Stool.jpg
      ├── Foot Step.jpg
      ├── Basin.jpg
      ├── Saline Stand.jpg
      ├── Fold Screen.jpg
      ├── Carts.jpg
      ├── Machine Trolley.jpg
      ├── Monitor Trolley.jpg
      ├── Dressing Trolley.jpg
      ├── Bin.jpg
      ├── Wheel Chair.jpg
      └── Stretcher.jpg
```

## Image Requirements

### **Recommended Specifications:**
- **Format**: PNG with transparent background (recommended) or JPG
- **Size**: 200x200px to 400x400px
- **Aspect Ratio**: Square (1:1)
- **File Size**: Under 100KB for fast loading
- **Background**: Transparent or white
- **Orientation**: Front-facing chair view

### **Image Naming Convention:**
Follow this pattern: `{material}-{type}.png`

**Examples:**
- `mesh-high-back.png` - Mesh Office Chair, High Back variant
- `leather-visitor.png` - Leatherette Office Chair, Visitor variant
- `fabric-mid-back.png` - Fabric Office Chair, Mid Back variant

## Current Image Mappings

### Mesh Office Chair (`/products/category/seating/mesh-office-chair`)
| Variant | Image Path | Image File |
|---------|-----------|------------|
| High Back (M) | `/images/variants/mesh-high-back.png` | `mesh-high-back.png` |
| Mid Back (M) | `/images/variants/mesh-mid-back.png` | `mesh-mid-back.png` |
| Low Back (M) | `/images/variants/mesh-low-back.png` | `mesh-low-back.png` |
| Visitor (M) | `/images/variants/mesh-visitor.png` | `mesh-visitor.png` |

### Leatherette Office Chair (`/products/category/seating/leatherette-office-chair`)
| Variant | Image Path | Image File |
|---------|-----------|------------|
| High Back (L) | `/images/variants/leather-high-back.png` | `leather-high-back.png` |
| Mid Back (L) | `/images/variants/leather-mid-back.png` | `leather-mid-back.png` |
| Low Back (L) | `/images/variants/leather-low-back.png` | `leather-low-back.png` |
| Visitor (L) | `/images/variants/leather-visitor.png` | `leather-visitor.png` |

### Fabric Office Chair (`/products/category/seating/fabric-office-chair`)
| Variant | Image Path | Image File |
|---------|-----------|------------|
| High Back | `/images/variants/fabric-high-back.png` | `fabric-high-back.png` |
| Mid Back | `/images/variants/fabric-mid-back.png` | `fabric-mid-back.png` |
| Task Chair | `/images/variants/fabric-task-chair.png` | `fabric-task-chair.png` |

### Recliner Chair (`/products/category/seating/recliner-chair`)
| Variant | Image Path | Image File |
|---------|-----------|------------|
| Executive | `/images/variants/recliner-executive.png` | `recliner-executive.png` |
| Premium | `/images/variants/recliner-premium.png` | `recliner-premium.png` |
| Standard | `/images/variants/recliner-standard.png` | `recliner-standard.png` |
| Compact | `/images/variants/recliner-compact.png` | `recliner-compact.png` |

### Cafe Dining Chair (`/products/category/seating/cafe-dining-chair`)
| Variant | Image Path | Image File |
|---------|-----------|------------|
| With Arms | `/images/variants/cafe-with-arms.png` | `cafe-with-arms.png` |
| Without Arms | `/images/variants/cafe-without-arms.png` | `cafe-without-arms.png` |
| Bar Stool | `/images/variants/cafe-bar-stool.png` | `cafe-bar-stool.png` |
| Bench | `/images/variants/cafe-bench.png` | `cafe-bench.png` |

### Auditorium Chair (`/products/category/seating/auditorium-chair`)
| Variant | Image Path | Image File |
|---------|-----------|------------|
| Fixed | `/images/variants/auditorium-fixed.png` | `auditorium-fixed.png` |
| Tip-Up | `/images/variants/auditorium-tip-up.png` | `auditorium-tip-up.png` |
| With Writing Pad | `/images/variants/auditorium-writing-pad.png` | `auditorium-writing-pad.png` |
| VIP | `/images/variants/auditorium-vip.png` | `auditorium-vip.png` |

### Lounge Chair (`/products/category/seating/lounge-chair`)
| Variant | Image Path | Image File |
|---------|-----------|------------|
| Single Seater | `/images/variants/lounge-single.png` | `lounge-single.png` |
| Reclining | `/images/variants/lounge-reclining.png` | `lounge-reclining.png` |
| Accent Chair | `/images/variants/lounge-accent.png` | `lounge-accent.png` |
| Ottoman Set | `/images/variants/lounge-ottoman.png` | `lounge-ottoman.png` |

### Wood Chair (`/products/category/seating/wood-chair`)
| Variant | Image Path | Image File |
|---------|-----------|------------|
| Classic | `/images/variants/wood-classic.png` | `wood-classic.png` |
| Modern | `/images/variants/wood-modern.png` | `wood-modern.png` |
| Carved | `/images/variants/wood-carved.png` | `wood-carved.png` |
| Minimalist | `/images/variants/wood-minimalist.png` | `wood-minimalist.png` |

## How to Add Images

### Step 1: Create the Folder
```bash
# Navigate to your project root
cd c:\Users\DELL\Desktop\project

# Create the variants folder
mkdir public\images\variants
```

### Step 2: Add Your Images
Place your chair images in `public/images/variants/` with the exact names listed above.

### Step 3: Verify Images Display
1. Start the dev server: `npm run dev`
2. Navigate to any subcategory page
3. The circular variant buttons should now show your images instead of emoji icons

## Fallback Behavior

If an image is not found or the path is missing:
- The system will display the 🪑 emoji icon as a fallback
- No errors will be thrown
- Users can still filter products normally

## Customizing Image Paths

To change image paths, edit `src/data/productsData.ts`:

```typescript
variants: [
  { 
    name: "High Back (M)", 
    slug: "high-back-m", 
    image: "/images/variants/mesh-high-back.png" // Change this path
  },
  // ... more variants
]
```

## Adding New Variants

When adding new variants with images:

1. **Update productsData.ts:**
```typescript
{ 
  name: "Your Subcategory", 
  slug: "your-subcategory",
  variants: [
    { 
      name: "Your Variant", 
      slug: "your-variant", 
      image: "/images/variants/your-image.png" // Add image path
    }
  ]
}
```

2. **Add the image file:**
   - Place `your-image.png` in `public/images/variants/`

3. **Test:**
   - Navigate to the subcategory page
   - Verify the image displays correctly

## Image Display Specifications

### In the UI:
- **Container**: 80px × 80px (mobile), 96px × 96px (desktop)
- **Image Size**: 64px × 64px (mobile), 80px × 80px (desktop)
- **Fit**: `object-contain` - maintains aspect ratio
- **Border**: Circular with ring effects
- **States**: 
  - Default: Gray ring
  - Hover: Orange tint ring
  - Selected: Orange ring with shadow

## Tips for Best Results

1. **Use High-Quality Images**: Clear, professional product photos
2. **Consistent Style**: Use similar angles and lighting for all variants
3. **Transparent Backgrounds**: Looks cleaner in circular containers
4. **Optimize File Size**: Compress images to improve load times
5. **Test Responsiveness**: Check how images look on mobile and desktop

## Troubleshooting

### Images Not Displaying?
1. Check file paths are correct
2. Verify images are in `public/images/variants/`
3. Check file names match exactly (case-sensitive)
4. Clear browser cache and refresh
5. Check browser console for 404 errors

### Images Look Blurry?
1. Use higher resolution images (at least 200x200px)
2. Export at 2x size for retina displays
3. Use PNG format for better quality

### Images Don't Fit Well?
1. Crop images to square aspect ratio
2. Add padding around the chair in the image
3. Adjust the `w-16 h-16 md:w-20 md:h-20` classes in `Subcategory.tsx`

---

**Need Help?**
- Check the browser console for errors
- Verify image paths in the Network tab
- Test with a simple placeholder image first

**Last Updated**: 2025-01-XX

