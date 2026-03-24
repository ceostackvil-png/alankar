# Product Navigation & Filtering Guide

## Overview
This guide explains the multi-level product navigation and filtering system implemented in the furniture e-commerce website.

## Navigation Hierarchy

```
Products Page
    ↓
Category (e.g., Seating, Table, Storage)
    ↓
Subcategory (e.g., Mesh Office Chair, Leatherette Office Chair)
    ↓
Variant Filter (e.g., High Back (M), Mid Back (M), Low Back (M), Visitor (M))
    ↓
Individual Products
```

## User Flow

### 1. **Products Page** (`/products`)
- Displays all main categories (Seating, Table, Storage, etc.)
- User clicks on a category card to view subcategories

### 2. **Category Page** (`/products/category/:category`)
- Shows all subcategories within the selected category
- Example: In "Seating" → shows Mesh Office Chair, Leatherette Office Chair, etc.
- User clicks on a subcategory to view variants and products

### 3. **Subcategory Page** (`/products/category/:category/:subcategory`)
- **Breadcrumb Navigation**: HOME / SEATING / MESH OFFICE CHAIR
- **Page Title**: Centered, large subcategory name
- **Variant Filters**: Circular buttons for filtering products by variant
  - "ALL" button (orange gradient when selected)
  - Individual variant buttons with chair icons
  - Selected variant has orange ring and scale animation
- **Product Grid**: Shows products filtered by selected variant

### 4. **Product Detail Page** (`/products/:id`)
- Full product details with images, specifications, and features

## Implementation Details

### Data Structure

#### Category
```typescript
{
  name: "Seating",
  slug: "seating",
  description: "Ergonomic chairs for every workspace need.",
  heroImage: "...",
  subcategories: [...]
}
```

#### Subcategory with Variants
```typescript
{
  name: "Mesh Office Chair",
  slug: "mesh-office-chair",
  variants: [
    { name: "High Back (M)", slug: "high-back-m" },
    { name: "Mid Back (M)", slug: "mid-back-m" },
    { name: "Low Back (M)", slug: "low-back-m" },
    { name: "Visitor (M)", slug: "visitor-m" }
  ]
}
```

#### Product with Variant
```typescript
{
  id: 1,
  name: "Mesh Office Chair - High Back",
  category: "Seating",
  subcategory: "Mesh Office Chair",
  variant: "High Back (M)",
  price: "₹12,500",
  image: "...",
  description: "...",
  features: [...]
}
```

### Variant Filter UI

The variant filter displays:
- **ALL Button**: Shows all products in the subcategory
- **Variant Buttons**: One for each variant defined in the subcategory
- **Visual States**:
  - Default: Gray background, gray ring
  - Hover: Orange tint
  - Selected: Orange ring, scale-up animation, orange text

### Filtering Logic

```typescript
const items = selectedVariant === "all" 
  ? itemsForSubcategory 
  : itemsForSubcategory.filter((p) => {
      const variantSlug = p.variant ? slugify(p.variant) : "";
      return variantSlug === selectedVariant;
    });
```

## Adding New Categories/Subcategories/Variants

### To Add a New Category:
Edit `src/data/productsData.ts`:
```typescript
{
  name: "Your Category Name",
  slug: "your-category-slug",
  description: "Category description",
  heroImage: "image-url",
  subcategories: [...]
}
```

### To Add Variants to a Subcategory:
```typescript
{
  name: "Subcategory Name",
  slug: "subcategory-slug",
  variants: [
    { name: "Variant Name", slug: "variant-slug" },
    // Add more variants...
  ]
}
```

### To Add Products with Variants:
Edit `src/data/productList.ts`:
```typescript
{
  id: 101,
  name: "Product Name",
  category: "Category Name",
  subcategory: "Subcategory Name",
  variant: "Variant Name", // Must match variant name exactly
  price: "₹10,000",
  image: "image-url",
  description: "...",
  features: [...]
}
```

## Styling Notes

### Breadcrumb
- Font: Serif with uppercase tracking
- Colors: Gray 600 (links), Gray 900 (current)
- Hover: Orange 600

### Variant Filter Buttons
- Size: 80x80px (mobile), 96x96px (desktop)
- Border-radius: Full circle (rounded-full)
- Selected: Ring-4 orange-600, scale-110
- Unselected: Ring-1 gray-200
- ALL button: Gradient background (orange-400 to orange-600)

### Product Grid
- Grid: 2 columns (sm), 3 columns (lg)
- Gap: 24px (gap-6)
- Cards: AnimatedCard component with hover effects

## Routes

| Route | Description |
|-------|-------------|
| `/products` | All products with category filter |
| `/products/category/:category` | Subcategories within a category |
| `/products/category/:category/:subcategory` | Products filtered by variant |
| `/products/:id` | Individual product details |

## Tips

1. **Consistency**: Always use the same variant names in both `productsData.ts` and `productList.ts`
2. **Slugs**: Slugs are auto-generated using the `slugify()` function
3. **Images**: Replace the 🪑 emoji icon with actual chair images for better UX
4. **Minimum Products**: The system auto-generates 4 products per subcategory if fewer exist

## Example User Journey

1. User clicks "Products" in navigation
2. User sees all categories (Seating, Table, Storage, etc.)
3. User clicks "Seating"
4. User sees subcategories (Mesh Office Chair, Leatherette Office Chair, etc.)
5. User clicks "Mesh Office Chair"
6. User sees breadcrumb: HOME / SEATING / MESH OFFICE CHAIR
7. User sees title: "Mesh Office Chair"
8. User sees variant filters: ALL, High Back (M), Mid Back (M), Low Back (M), Visitor (M)
9. User clicks "High Back (M)"
10. Product grid updates to show only High Back mesh chairs
11. User clicks on a product to view details

---

**Last Updated**: 2025-01-XX
**Version**: 1.0

