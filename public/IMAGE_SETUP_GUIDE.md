# 🥬 Beautiful Curly Kale Image - Setup Guide

## 📸 Image Description:
Your image shows a beautiful close-up of vibrant, curly kale with:
- Fresh bright green color with lime-green edges
- Ruffled and crinkled surface texture
- Dense, voluminous appearance
- Natural lighting with soft shadows
- Perfect for an agricultural/farming theme!

## 📂 How to Add Your Image:

### Step 1: Save the Image
1. Save your image as `bronch.jpg` (or whatever name you prefer)
2. Place it in: `web/public/`

### Step 2: File Naming
Your image file should be:
- **Location**: `web/public/bronch.jpg`
- **Full path**: `C:\Users\LENOVO\.vscode\Hackton_SDIT\AgriSiri\web\public\bronch.jpg`

### Step 3: Image Optimization (Optional but Recommended)
For best results, optimize the image:
- **Size**: 1920x1080 or 2560x1440 pixels
- **Format**: JPG (already set)
- **Quality**: High quality (85-95%)
- **File size**: Under 500KB for fast loading

### Step 4: Alternative Names
If you save it with a different name, update the dashboard:
```tsx
// In web/src/app/dashboard/page.tsx, line 110
backgroundImage: "url('/bronch.jpg')"  // Change to your filename
```

Example alternatives:
- `backgroundImage: "url('/kale-bg.jpg')"`
- `backgroundImage: "url('/welcome-bg.jpg')"`
- `backgroundImage: "url('/agriculture.jpg')"`

## 🎨 Current Setup:

The welcome section is already configured to:
- ✅ Use your image as background
- ✅ Expand to cover entire section (background-size: cover)
- ✅ Center the image (background-position: center)
- ✅ Add dark overlay for text readability
- ✅ Display text on top of image

## 🚀 After Adding Your Image:

1. **Refresh browser** at http://localhost:3001
2. **View dashboard** - You'll see your beautiful kale image!
3. **Text displays** on top with dark overlay for readability

## 💡 Pro Tips:

**For Best Visual Results:**
- Use a high-resolution image (1920px wide or more)
- Keep file size reasonable (< 500KB)
- Ensure good contrast for text readability
- Your kale image is perfect - it's green and agricultural-themed!

---

**Your beautiful curly kale image will look amazing as the welcome background!** 🌿✨

