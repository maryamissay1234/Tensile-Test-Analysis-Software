# Tensile Test Analysis Software (Vercel Web Edition)

## Features Included
- **Fixed Custom Data Mode:** Paste Force (N) & Extension (mm) pairs separated by spaces, commas, or tabs (headers skipped automatically) and instantly see all 6 KPIs, Elastic/Plastic/UTS curve, hover tooltips, and Energy Absorption donut chart.
- **42 Built-in Materials Across All Series:** Carbon & Alloy Steels, Stainless Steels (200/300/400/PH), Aluminum (1000–7000 series), Copper/Brass/Bronze/Titanium, Magnesium/Nickel/Zinc, Polymers & Thermoplastics, Composites, Elastomers, and Wood.
- **Complete Testing & Export History:** Every saved test stores its exact **Test Date**, **Last PDF Generated Date**, and **Last CSV Generated Date** inside your browser's `localStorage`.
- **Single or Batch PDF & CSV Exports:** Select **1, 2, 3, 5, or all tests** in the History tab to download a single combined multi-page **PDF Lab Report** or one combined **CSV** file.

## How to Deploy on Vercel (Zero Terminal)
1. Extract `Tensile_Test_Vercel_Enhanced.zip`.
2. Go to [https://vercel.com](https://vercel.com) and sign in.
3. Click **Add New → Project** (or drag and drop the extracted folder onto **https://vercel.com/new** if using Vercel CLI/GitHub).
4. **Easiest method (GitHub):** Create a new GitHub repo, upload these 5 files (`index.html`, `styles.css`, `materials.js`, `app.js`, `vercel.json`), then import that repo in Vercel and click **Deploy**.
5. Vercel will immediately give you a live `https://...vercel.app` link!
