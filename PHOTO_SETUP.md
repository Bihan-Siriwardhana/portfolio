# Adding Your Photo to the Portfolio

## Quick Setup

1. **Add your photo to the public folder:**
   ```
   portfolio/public/photo.jpg
   ```

2. **Update the Hero component:**
   Replace `/api/placeholder/320/320` with `/photo.jpg` in `src/components/Hero.js` line 15:
   ```jsx
   src="/photo.jpg"
   ```

## Photo Requirements

- **Format**: JPG, PNG, or WebP
- **Size**: 400x400px minimum (square aspect ratio)
- **Quality**: High resolution for crisp display
- **File size**: Under 500KB for fast loading

## Alternative: Using External URL

If hosting photo elsewhere, replace with full URL:
```jsx
src="https://your-domain.com/your-photo.jpg"
```

## Fallback

The current setup shows a developer emoji (👨‍💻) if photo fails to load.

## Enhanced Features Added

✅ **Professional photo display with gradient border**
✅ **Smooth dark/light mode toggle with icons**
✅ **Enhanced animations and hover effects**
✅ **Better color gradients and modern design**
✅ **Improved responsive layout**
✅ **Professional button styling**

Your portfolio is now ready with premium design and photo support!