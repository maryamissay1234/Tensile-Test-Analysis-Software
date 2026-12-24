// Remove Custom Data from built-in materials list; 42 engineering materials across all major series
const MATERIAL_GROUPS = [
  {
    group: "Carbon & Alloy Steels",
    items: [
      { id: "steel_1018", name: "Mild Steel (AISI 1018)", gauge: 50, fracture: 12.0, elastic: 3, data: "0 0\n5000 0.025\n10000 0.050\n15000 0.075\n18000 0.100\n22000 0.500\n26000 2.000\n28000 5.000\n25000 8.000" },
      { id: "steel_1020", name: "Low Carbon Steel (AISI 1020)", gauge: 50, fracture: 12.5, elastic: 3, data: "0 0\n6000 0.020\n12000 0.040\n18000 0.060\n24000 0.180\n28500 1.500\n33000 5.000\n29500 10.000" },
      { id: "steel_1045", name: "Medium Carbon Steel (AISI 1045)", gauge: 50, fracture: 8.0, elastic: 3, data: "0 0\n8000 0.025\n16000 0.050\n24000 0.075\n31000 0.180\n38500 1.200\n45500 3.800\n42000 6.500" },
      { id: "steel_1095", name: "High Carbon Steel (AISI 1095)", gauge: 50, fracture: 4.5, elastic: 4, data: "0 0\n9000 0.045\n18000 0.090\n27000 0.135\n36000 0.180\n46000 0.550\n55000 1.800\n58500 3.200\n54000 4.100" },
      { id: "steel_a36", name: "Structural Steel (ASTM A36)", gauge: 50, fracture: 11.5, elastic: 3, data: "0 0\n5500 0.018\n11000 0.036\n16500 0.054\n19600 0.160\n24500 1.800\n31400 5.200\n28200 9.500" },
      { id: "steel_4140", name: "Chromoly Steel (AISI 4140)", gauge: 50, fracture: 6.5, elastic: 3, data: "0 0\n12000 0.038\n24000 0.076\n36000 0.114\n46000 0.220\n52000 1.500\n56500 3.500\n51000 5.800" },
      { id: "steel_4340", name: "Alloy Steel (AISI 4340)", gauge: 50, fracture: 6.0, elastic: 3, data: "0 0\n15000 0.048\n30000 0.096\n45000 0.144\n58000 0.300\n64000 1.600\n68000 3.200\n62000 5.200" },
      { id: "cast_iron", name: "Gray Cast Iron (Brittle)", gauge: 50, fracture: 0.45, elastic: 4, data: "0 0\n3500 0.030\n7000 0.060\n10500 0.095\n13500 0.150\n15800 0.240\n16900 0.360" },
      { id: "wrought_iron", name: "Wrought Iron (Ductile)", gauge: 50, fracture: 15.0, elastic: 3, data: "0 0\n4200 0.022\n8400 0.044\n12600 0.066\n16000 0.160\n19500 1.200\n22800 4.500\n23500 8.000\n20500 12.500" }
    ]
  },
  {
    group: "Stainless Steels (200/300/400/PH)",
    items: [
      { id: "ss_201", name: "Stainless Steel 201", gauge: 50, fracture: 22.0, elastic: 3, data: "0 0\n8000 0.026\n16000 0.052\n24000 0.078\n28500 0.280\n39000 4.000\n52000 14.000\n46500 20.000" },
      { id: "ss_304", name: "Stainless Steel 304", gauge: 50, fracture: 20.0, elastic: 3, data: "0 0\n7500 0.040\n15000 0.080\n22500 0.120\n29000 0.350\n38000 3.000\n45000 8.500\n48500 14.000\n44000 18.500" },
      { id: "ss_316", name: "Stainless Steel 316L (Marine)", gauge: 50, fracture: 21.0, elastic: 3, data: "0 0\n6500 0.021\n13000 0.042\n19500 0.063\n24000 0.300\n34000 4.500\n43500 13.500\n39000 19.000" },
      { id: "ss_410", name: "Stainless Steel 410 (Martensitic)", gauge: 50, fracture: 10.0, elastic: 3, data: "0 0\n7000 0.022\n14000 0.044\n21000 0.066\n26500 0.200\n34000 2.000\n39200 5.500\n35500 8.800" },
      { id: "ss_17_4ph", name: "Stainless Steel 17-4 PH", gauge: 50, fracture: 6.0, elastic: 3, data: "0 0\n18000 0.058\n36000 0.116\n54000 0.174\n68000 0.320\n75000 1.800\n78500 3.600\n72000 5.400" }
    ]
  },
  {
    group: "Aluminum Alloys (1000–7000 Series)",
    items: [
      { id: "al_1100", name: "Aluminum 1100-O (Pure)", gauge: 50, fracture: 17.5, elastic: 3, data: "0 0\n1200 0.011\n2400 0.022\n3600 0.033\n5200 0.800\n6600 4.500\n7050 10.000\n6200 15.500" },
      { id: "al_2024", name: "Aluminum 2024-T3 (Aircraft)", gauge: 50, fracture: 9.0, elastic: 3, data: "0 0\n6800 0.060\n13600 0.120\n20400 0.180\n26500 0.320\n32000 2.200\n37800 5.500\n34200 8.200" },
      { id: "al_5052", name: "Aluminum 5052-H32 (Marine)", gauge: 50, fracture: 8.5, elastic: 3, data: "0 0\n4000 0.036\n8000 0.072\n12000 0.108\n15200 0.250\n16800 1.800\n17900 4.500\n16200 7.600" },
      { id: "al_6061", name: "Aluminum 6061-T6 (Structural)", gauge: 50, fracture: 6.0, elastic: 3, data: "0 0\n5400 0.050\n10800 0.100\n16200 0.150\n21000 0.250\n23200 1.200\n24400 3.200\n22800 5.500" },
      { id: "al_7075", name: "Aluminum 7075-T6 (Aerospace)", gauge: 50, fracture: 5.5, elastic: 3, data: "0 0\n9000 0.080\n18000 0.160\n27000 0.240\n36000 0.380\n41500 1.800\n44900 3.400\n41200 5.000" }
    ]
  },
  {
    group: "Copper, Brass, Bronze & Titanium",
    items: [
      { id: "cu_c110", name: "Copper C11000 (ETP)", gauge: 50, fracture: 22.5, elastic: 3, data: "0 0\n3600 0.020\n5400 0.030\n7800 0.200\n12500 2.500\n16000 9.000\n17300 15.000\n14800 21.000" },
      { id: "brass_c260", name: "Cartridge Brass C26000", gauge: 50, fracture: 20.0, elastic: 3, data: "0 0\n4200 0.024\n8400 0.048\n12600 0.072\n18000 1.200\n25000 6.500\n29500 13.000\n26200 18.500" },
      { id: "brass_c360", name: "Free-Machining Brass C36000", gauge: 50, fracture: 12.5, elastic: 3, data: "0 0\n4500 0.030\n9000 0.060\n12500 0.150\n20000 1.800\n26500 5.500\n29800 9.500\n26500 11.800" },
      { id: "bronze_c510", name: "Phosphor Bronze C51000", gauge: 50, fracture: 14.0, elastic: 3, data: "0 0\n5000 0.029\n10000 0.058\n15000 0.087\n22000 0.450\n29000 3.200\n33500 8.000\n30000 12.500" },
      { id: "ti_gr2", name: "Titanium Grade 2 (CP)", gauge: 50, fracture: 10.0, elastic: 3, data: "0 0\n7000 0.042\n14000 0.084\n21000 0.126\n24500 0.300\n26200 2.500\n27100 5.800\n24800 9.000" },
      { id: "ti_6al4v", name: "Titanium Ti-6Al-4V (Grade 5)", gauge: 50, fracture: 7.0, elastic: 4, data: "0 0\n18000 0.100\n36000 0.200\n54000 0.300\n68000 0.420\n72500 1.800\n74600 4.200\n69000 6.500" }
    ]
  },
  {
    group: "Magnesium, Nickel & Zinc Alloys",
    items: [
      { id: "mg_az31b", name: "Magnesium AZ31B", gauge: 50, fracture: 7.5, elastic: 3, data: "0 0\n3500 0.050\n7000 0.100\n10500 0.150\n13500 0.320\n17800 2.200\n20400 4.800\n18600 6.800" },
      { id: "inconel_718", name: "Inconel 718 (Nickel Superalloy)", gauge: 50, fracture: 10.0, elastic: 3, data: "0 0\n20000 0.062\n40000 0.124\n60000 0.186\n78000 0.380\n92000 2.500\n99500 6.200\n91000 9.200" },
      { id: "zinc_zamak3", name: "Zinc Alloy (Zamak 3)", gauge: 50, fracture: 5.0, elastic: 3, data: "0 0\n4000 0.030\n8000 0.060\n12000 0.090\n16500 0.400\n20200 1.800\n22200 3.200\n20100 4.500" }
    ]
  },
  {
    group: "Polymers & Thermoplastics",
    items: [
      { id: "poly_nylon66", name: "Nylon 6/6", gauge: 50, fracture: 30.0, elastic: 3, data: "0 0\n1500 0.340\n3000 0.680\n4500 1.150\n5400 2.400\n5800 7.500\n6100 18.000\n5600 28.000" },
      { id: "poly_abs", name: "ABS Plastic", gauge: 50, fracture: 15.0, elastic: 3, data: "0 0\n800 0.220\n1600 0.440\n2400 0.660\n3100 1.200\n3450 3.500\n3300 8.500\n2950 13.500" },
      { id: "poly_pc", name: "Polycarbonate (PC)", gauge: 50, fracture: 45.0, elastic: 3, data: "0 0\n1200 0.320\n2400 0.640\n3600 0.960\n4700 2.200\n4400 10.000\n5100 32.000\n4850 42.000" },
      { id: "poly_hdpe", name: "HDPE (High-Density Polyethylene)", gauge: 50, fracture: 60.0, elastic: 3, data: "0 0\n600 0.380\n1200 0.760\n1800 1.500\n2150 4.000\n2200 15.000\n1950 38.000\n1800 56.000" },
      { id: "poly_pvc", name: "Rigid PVC", gauge: 50, fracture: 20.0, elastic: 3, data: "0 0\n1000 0.210\n2000 0.420\n3000 0.630\n3850 1.400\n4100 4.000\n3750 12.000\n3400 18.000" },
      { id: "poly_pmma", name: "PMMA / Acrylic (Brittle)", gauge: 50, fracture: 2.0, elastic: 4, data: "0 0\n1200 0.250\n2400 0.500\n3600 0.750\n4600 1.100\n5340 1.850" },
      { id: "poly_peek", name: "PEEK (High-Temp Polymer)", gauge: 50, fracture: 18.0, elastic: 3, data: "0 0\n1800 0.280\n3600 0.560\n5400 0.840\n6900 1.800\n7600 6.000\n7200 12.000\n6700 16.500" }
    ]
  },
  {
    group: "Composites, Elastomers & Wood",
    items: [
      { id: "comp_cfrp", name: "Carbon Fiber (CFRP)", gauge: 50, fracture: 0.60, elastic: 5, data: "0 0\n25000 0.118\n50000 0.236\n75000 0.354\n100000 0.472\n117800 0.580" },
      { id: "comp_gfrp", name: "Fiberglass (GFRP E-Glass)", gauge: 50, fracture: 1.10, elastic: 4, data: "0 0\n12000 0.190\n24000 0.380\n36000 0.570\n48000 0.800\n56500 1.050" },
      { id: "comp_kevlar", name: "Aramid / Kevlar Composite", gauge: 50, fracture: 1.40, elastic: 4, data: "0 0\n18000 0.220\n36000 0.440\n54000 0.660\n72000 0.920\n86000 1.300" },
      { id: "elast_rubber", name: "Natural Rubber (Elastomer)", gauge: 50, fracture: 200.0, elastic: 3, data: "0 0\n80 5.0\n160 10.0\n350 35.0\n680 80.0\n1150 135.0\n1570 185.0" },
      { id: "elast_silicone", name: "Silicone Rubber", gauge: 50, fracture: 150.0, elastic: 3, data: "0 0\n40 4.0\n80 8.0\n190 25.0\n360 60.0\n520 100.0\n680 140.0" },
      { id: "wood_oak", name: "Structural Oak (Parallel Grain)", gauge: 50, fracture: 0.60, elastic: 4, data: "0 0\n1800 0.095\n3600 0.190\n5400 0.285\n6500 0.380\n7070 0.550" },
      { id: "wood_pine", name: "Douglas Fir / Pine", gauge: 50, fracture: 0.55, elastic: 4, data: "0 0\n1400 0.090\n2800 0.180\n4200 0.270\n5100 0.380\n5600 0.520" }
    ]
  }
];
