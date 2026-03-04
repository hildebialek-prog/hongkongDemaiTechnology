export interface Product {
  id: string;
  name: string;
  category: "machinery" | "equipment" | "tools" | "components" | "electrical" | "specialty";
  image: string;
  imageHover: string;
  image_gallery: string[];
  shortDescription: string;
  fullDescription: string;
  rating: number;
  isNew?: boolean;
  price?: number;
  specs?: Record<string, string>;
}

export const products: Product[] = [
  // Industrial Machinery
  {
    id: "mach-001",
    name: "CNC Milling Machine Pro-5000",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/H69d4ce4eba614d37b45857e9fef304509.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H79993f3588234d368adaf6e491a3e132g.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H4d20f6cf535245cf8fdb7dd6ecd88589e.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H39e88ed15eae4315a06bad914836b110I.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd720104774f14c11b54ccbfd3d2e2fda9.jpg?avif=close&webp=close",
    ],
    shortDescription: "High-precision CNC milling machine for industrial manufacturing",
    fullDescription:
      "CNC Milling Machine Pro-5000 provides advanced cutting accuracy, rigid frame stability, and automation-ready operation—ideal for metalworking and production lines.",
    rating: 4.8,
    isNew: true,
    price: 24999,
    specs: {
      "Spindle Power": "7.5kW",
      "Max RPM": "24000",
      "Work Area": "500x400x300mm",
      "Material": "Steel, Aluminum, Plastics"
    }
  },
  {
    id: "mach-002",
    name: "HydraCut Industrial Laser Cutter 1500W",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/Haca437d428d2453bb84a922145bc166ej.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H665d990dc0564dc19b817d603337f5958.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/He7713c8fc79340a7b55596216a810e3aP.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb4c3301f71d64b23b7e1e1ad5d5f6082O.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6287f533e6ea4e42ae99932cbffea27f3.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H08de31a09c1f43589ac47b492e176e91K.png?avif=close&webp=close"
    ],
    shortDescription: "Fiber laser cutting system for sheet metal fabrication.",
    fullDescription:
      "HydraCut 1500W delivers fast, clean cuts with fiber-optic laser precision. Designed for workshop fabrication and small-scale industrial production.",
    rating: 4.7,
    isNew: true,
    price: 18999,
    specs: {
      "Laser Power": "1500W",
      "Cutting Speed": "25m/min",
      "Work Area": "1300x900mm",
      "Supported Materials": "SS, MS, Aluminum"
    }
  },
  {
    id: "mach-003",
    name: "SteelForm Hydraulic Press 20T",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/Hbef070b5069b478b9ece6b92aee86f13O.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Heee3db43b05b4802955093390a8233e6N.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hfaa1b56d27234628b58c6a3e81879395D.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H505be78d1dfc40e6bd05b19585b2e2e31.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H118869e7ce6d495f988d70dea0cf7198U.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H09f0ba85a2ff4bf19f94d7451ca3cfc9q.jpg?avif=close&webp=close"
    ],
    shortDescription: "20-ton industrial hydraulic press for workshops.",
    fullDescription:
      "SteelForm 20T provides stable pressing force for metal shaping, bending, and component assembly tasks.",
    rating: 4.6,
    isNew: true,
    price: 5990,
    specs: {
      "Max Pressure": "20 Tons",
      "Stroke": "160mm",
      "Frame Material": "High-carbon Steel",
      "Applications": "Bending, Pressing, Forming"
    }
  },
  {
    id: "mach-004",
    name: "AutoLift Electric Pallet Stacker 1.5T",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/H1dc341aff03540b190f82efb73d5b165Q.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hf7c101f4d49e407e8d9c6539229acf69L.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H1ef63b9c098d4d7985e513839ca9c4afo.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H81a580f7356d4bd585f42129125d1e27e.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb2ef152ff5c3488ba5dcd34bfe17fd38l.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H301a184728f44ccfa1740b13dbb4158a4.png?avif=close&webp=close"
    ],
    shortDescription: "Electric pallet stacker for warehouses and logistics.",
    fullDescription:
      "AutoLift Stacker offers powered lifting, ergonomic controls, and high-load stability, ideal for warehouse operations.",
    rating: 4.7,
    isNew: true,
    price: 3299,
    specs: {
      "Load Capacity": "1500kg",
      "Lift Height": "3.0m",
      "Battery": "24V / 120Ah",
      "Material": "Reinforced Steel"
    }
  },
  {
    id: "mach-005",
    name: "RotoMix Industrial Mixer 50L",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/Hd54b25ea7fa34dd7a59dbcab4587bba1O.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H2c5d2c34f1be4718aba452c8ecc9e8b7y.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H664610394dd84af0945532db5d381177u.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7321ebc227ef4a3b9294009166bb4e8ab.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb09ebdb90cf9472fbe6b888de7cf6087O.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hede4bfd86a3d42bca6060aff493bea3fW.jpg?avif=close&webp=close"
    ],
    shortDescription: "50L rotating industrial mixer for powders and grains.",
    fullDescription:
      "RotoMix 50L ensures even mixing performance with stainless drum construction and variable speed control.",
    rating: 4.5,
    isNew: true,
    price: 2190,
    specs: {
      "Capacity": "50 Liters",
      "Drum Material": "Stainless Steel",
      "Speed Range": "20–60 RPM",
      "Applications": "Powder, Grain, Chemical Mixing"
    }
  },
  {
    id: "mach-006",
    name: "AirPro Industrial Air Compressor 10HP",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/Hece6ccfdae95415dac8b0324dd2a7611E.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H5914221367374a5ca08c04d48f1e86abM.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H7de83ec637b74ad1bf85e7f1ab52a097Z.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1d96ef2000d6424490f2b92b0aaa9f7bR.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H53297ccc924c491f8846993a4303ece0E.jpg?avif=close&webp=close"
    ],
    shortDescription: "Heavy-duty air compressor for workshop applications.",
    fullDescription:
      "AirPro 10HP offers consistent air pressure output for pneumatic tools, manufacturing equipment, and maintenance operations.",
    rating: 4.6,
    isNew: true,
    price: 3490,
    specs: {
      "Motor Power": "10HP",
      "Tank Capacity": "300L",
      "Airflow": "980L/min",
      "Pressure": "8 Bar"
    }
  },
  {
    id: "mach-007",
    name: "FlexCut Plasma Cutter 60A",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/H0168a6e98d3a4ad2ad3a519043dfe479g.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H32a76a90fe5744dda03f41dd4cddfbbaZ.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H114f791f85fb43969b90d8cf5139e810i.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H93fe7f552f594b14b97c2b37ab027091K.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6e7955ce9416462a9438bdfa93b90aafw.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H82ef09fc76f84be093cdc00f58c93717y.jpg?avif=close&webp=close"
    ],
    shortDescription: "60A plasma cutter for metal sheet and pipe cutting.",
    fullDescription:
      "FlexCut 60A delivers smooth, fast cutting with inverter technology and stable arc control.",
    rating: 4.6,
    isNew: true,
    price: 680,
    specs: {
      "Current": "20–60A",
      "Cut Thickness": "12mm",
      "Voltage": "220V",
      "Technology": "IGBT Inverter"
    }
  },
  {
    id: "mach-008",
    name: "RoboLift 6-Axis Assembly Arm",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/H125be9e1fa244d4ba6abd82ccd738e63a.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hddded20dc49540e599f85572a544684fL.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H282a31cc85f5403da9e2454ad4c3133aF.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf0c7214c63a0460e8be560139041d68eC.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H06a38da396d247bcab22e2aa81d8dac2h.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd999e92e7f4a470c9b77c999e3af5f171.jpg?avif=close&webp=close"
    ],
    shortDescription: "Entry-level robotic arm for assembly tasks.",
    fullDescription:
      "RoboLift 6-axis arm is ideal for pick-and-place workflows, small automated lines, and training labs.",
    rating: 4.7,
    isNew: true,
    price: 7999,
    specs: {
      "Axes": "6",
      "Payload": "5kg",
      "Reach": "850mm",
      "Repeatability": "±0.05mm"
    }
  },
  {
    id: "mach-009",
    name: "MegaSaw Industrial Bandsaw 14in",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/H349725165d7b489fb506e19e3fcecf41C.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H4699e213003040769a0052f28caa830aS.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H8d5e981779ec44faa9a56df2089a0aa9I.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H289adc633fd04bffab5ecba4657b6c1dR.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hde1d7664557a492f8b4a5c9d1ed14470m.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H787e4c77bf514c63b21292979016a649q.jpg?avif=close&webp=close"
    ],
    shortDescription: "Heavy-duty bandsaw for industrial wood and metal cutting.",
    fullDescription:
      "MegaSaw 14in provides stable cutting performance with adjustable blade speed for various materials.",
    rating: 4.5,
    isNew: true,
    price: 1290,
    specs: {
      "Blade Size": "14 inch",
      "Motor Power": "2.2kW",
      "Cut Height": "250mm",
      "Frame Material": "Cast Iron"
    }
  },
  {
    id: "mach-010",
    name: "TurboMix Concrete Mixer 350L",
    category: "machinery",
    image: "https://s.alicdn.com/@sc04/kf/H2d239b86ff4a471089a4fe316782057fD.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H3102dd98680b4d3db96325dcb7af75edU.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H0242b1641c024f9c8fee74461d187031O.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9ec1e72515ee4e39bfde4fa087e5c2f1B.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H83c87a7ddd164c67a9bfa1d7684b3a5fP.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4fed95e1d7e24c14bea52d5a53c90ad4a.jpg?avif=close&webp=close"
    ],
    shortDescription: "350L concrete mixer for construction and job sites.",
    fullDescription:
      "TurboMix provides reliable mixing power with a high-torque motor and reinforced drum designed for heavy-duty construction use.",
    rating: 4.6,
    isNew: true,
    price: 1590,
    specs: {
      "Capacity": "350 Liters",
      "Motor Power": "3kW",
      "Drum Thickness": "3mm",
      "Applications": "Concrete, Mortar Mixing"
    }
  },
  

  // Industrial Equipment
  {
    id: "equip-001",
    name: "Industrial Water Pump System",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/H10b9b6d641f247b08ab4e0597e0242c7y.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H2418083b2f7e46539a783e0295afe9f6f.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H7a9ccfcda825460ea9a4e09feca15791o.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0eef6fb98282429890672e9d7db93c59j.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H2d2e3c8a33644d28a9f83a0826e430fc8.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0677349c77074c358d88bdf84b77c7f7w.png?avif=close&webp=close"
    ],
    shortDescription: "Heavy-duty centrifugal pump for industrial water systems",
    fullDescription:
      "Industrial Water Pump System delivers reliable water transfer for manufacturing, cooling, and process applications. Features corrosion-resistant construction and energy-efficient performance.",
    rating: 4.6,
    isNew: true,
    price: 8999,
    specs: {
      "Flow Rate": "500 L/min",
      "Head": "50m",
      "Power": "5.5kW",
      "Material": "Stainless Steel"
    }
  },
  {
    id: "equip-002",
    name: "Electric Air Compressor 8 Bar",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/Hc30eb0b8b58b42b09e7099142a3b88c4b.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H106f4f96212542ed8a2aa7948b4aeba6F.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H9a76396873fe403ca7148f626e7ef66ee.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hce323d6369724595966b1676a5d7034dp.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0ebc08b987f9489fa03491f85d133126D.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hce6ab20dcb454a76b5ab244eaeb3187eT.jpg?avif=close&webp=close"
    ],
    shortDescription: "Industrial air compressor for workshop and factory use.",
    fullDescription:
      "This 8-bar electric air compressor provides stable airflow for pneumatic tools, production equipment, and general maintenance operations.",
    rating: 4.7,
    isNew: true,
    price: 2990,
    specs: {
      "Tank Capacity": "200L",
      "Motor Power": "7.5HP",
      "Airflow": "780 L/min",
      "Pressure": "8 Bar"
    }
  },
  {
    id: "equip-003",
    name: "Heavy-Duty Pallet Jack 3T",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/H8a2fd7b6e1f8476f9bbb4c676afedcd68.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H3ef54307ea4f4be9a2a19eb2ccdeedd2W.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H8166dbc4e6604e8f8eb09a526946efa0a.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1ca6820bd48e44fe8ca926103bb34c0dW.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hbb3a8942a138490a9e5e1b9a36dbc1aaA.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf69c0d1d9aa24fb1aac55fce79a21754u.jpg?avif=close&webp=close"
    ],
    shortDescription: "3-ton hand pallet jack for warehouses.",
    fullDescription:
      "Designed for industrial warehouses, the 3T pallet jack offers reinforced steel forks and smooth hydraulic lifting.",
    rating: 4.6,
    isNew: true,
    price: 380,
    specs: {
      "Load Capacity": "3000kg",
      "Fork Length": "1150mm",
      "Lift Height": "200mm",
      "Material": "Reinforced Steel"
    }
  },
  {
    id: "equip-004",
    name: "Industrial Ventilation Fan 600mm",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/Hb08f83d5a7e7472ca82dcceeddde9c4bR.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H366304c09b4445f89671319856bfcb5dc.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H786db1f52bdd4ed19b3f13ee6df45c37r.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H36364224eb424573ad5d619c28cced04m.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H884cdc5b4002429a86164189b6c86e9dF.png?avif=close&webp=close"
    ],
    shortDescription: "High-airflow industrial exhaust and ventilation fan.",
    fullDescription:
      "Built for factories and workshops, this 600mm industrial fan improves airflow and reduces heat buildup with energy-efficient motors.",
    rating: 4.5,
    isNew: true,
    price: 210,
    specs: {
      "Diameter": "600mm",
      "Airflow": "10,000 m³/h",
      "Motor Power": "0.75kW",
      "Voltage": "220V/380V"
    }
  },
  {
    id: "equip-005",
    name: "Construction Cement Mixer 260L",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/He955310105d74108a29fe73511e1aa0az.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hd36f643042ec4ce7bf905f601be8147fk.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H4d8534a1e3e64340aa37ad5faa464c18R.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H42f06c5951fc4b88882eb815c3ab8e82r.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He55a334a2af545a1842cc4d0caf6e7c4z.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7289f6e30e6e4db09a7c537fb44717883.jpg?avif=close&webp=close"
    ],
    shortDescription: "Reliable concrete mixer for construction tasks.",
    fullDescription:
      "This 260-liter cement mixer features a reinforced drum and stable frame suitable for small to medium construction sites.",
    rating: 4.6,
    isNew: true,
    price: 1290,
    specs: {
      "Capacity": "260L",
      "Motor Power": "2.2kW",
      "Drum Thickness": "3mm",
      "Applications": "Concrete, Mortar"
    }
  },
  {
    id: "equip-006",
    name: "Industrial Dehumidifier 90L/day",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/H693ea899f1844481818618feb5efc7e2h.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Haf3d7fbe9b584b469ecb4ef1ab27cf5fU.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H176d64831f8c48f6bbba000fcf3a00ecz.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5fe4d06c8c134dc0bf0755d5084943bcG.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1d468baa5d6a499c89becab3a07ee081y.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9be62d09cc574eeeab3131f9e3c0b406r.jpg?avif=close&webp=close"
    ],
    shortDescription: "Industrial moisture removal system for factories.",
    fullDescription:
      "This heavy-duty dehumidifier delivers 90L/day moisture extraction, suitable for storage rooms, workshops, and manufacturing floors.",
    rating: 4.7,
    isNew: true,
    price: 620,
    specs: {
      "Dehumidifying Capacity": "90L/day",
      "Power": "900W",
      "Tank Capacity": "10L",
      "Coverage": "120–150 m²"
    }
  },
  {
    id: "equip-007",
    name: "Mobile Scissor Lift Platform 6m",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/H5c4a78cb2b8e46d6be28b5875bac11d1V.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Ha89896ed1a9a4f71843056e522f64873y.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H0606e8dab8ba4f05a1988fed5eb7b2a3x.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0409f75c48cc471394cd19e0ffd518851.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H402eff565d9e48c1a34b467d7c9eccb5O.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H26207e0fbf6546a18ee9c1c372b2e5fbO.jpg?avif=close&webp=close"
    ],
    shortDescription: "6-meter electric scissor lift for maintenance tasks.",
    fullDescription:
      "Designed for facility management and warehouse operations, this mobile lift provides stable height access with safety rails and electric controls.",
    rating: 4.7,
    isNew: true,
    price: 4890,
    specs: {
      "Max Height": "6 meters",
      "Load Capacity": "320kg",
      "Battery": "24V",
      "Platform Size": "1.8m x 0.8m"
    }
  },
  {
    id: "equip-008",
    name: "Heavy-Duty Industrial Generator 20kW",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/Ha91231eb11c44b7a801b36ed6c4db041W.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H6efb31a12e29494f8b31b5a917dde361f.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H95aef2b4ec1144eeb6cc000e0b4f8d86d.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd860a85f8f6645579dd2e942421bf5c1P.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H8d072d997da54873addfb5772cb9abacV.jpg?avif=close&webp=close"
    ],
    shortDescription: "High-output generator for industrial backup power.",
    fullDescription:
      "This 20kW generator provides consistent electrical power for workshops, machinery, and emergency backup scenarios.",
    rating: 4.6,
    isNew: true,
    price: 6990,
    specs: {
      "Power Output": "20kW",
      "Fuel Type": "Diesel",
      "Voltage": "220V/380V",
      "Tank Capacity": "55L"
    }
  },
  {
    id: "equip-009",
    name: "Industrial Welding Machine 250A",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/He13195c4aa814ceab175942cbb04d3ddv.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H6eef388ca33b42a2b70b75c6c96130f05.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H4f6a9812ffb94ba4a5ef9021cc469ea81.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4aef808e386141cbbaa0b062754390a3F.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf8b7056dbcec4e02bda3690e60f99024P.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H57efb0bcfe764424ba530600dabdda0bZ.jpg?avif=close&webp=close"
    ],
    shortDescription: "250A IGBT welding machine for steel fabrication.",
    fullDescription:
      "The 250A welding machine provides stable arc performance and efficient power usage for industrial fabrication and repair work.",
    rating: 4.5,
    isNew: true,
    price: 350,
    specs: {
      "Current Range": "20–250A",
      "Voltage": "220V",
      "Technology": "IGBT",
      "Material": "Steel, Iron"
    }
  },
  {
    id: "equip-010",
    name: "Electric Pipe Bender 1-inch",
    category: "equipment",
    image: "https://s.alicdn.com/@sc04/kf/H54cc30997eb745bcbf19637739b64d2cB.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hf477dc72a73b4d31a52d46aa2bf0ac3ae.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H2fca0456b9224dbf8443a5325cbe5b4cL.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H469c5a8a061843c2adc147315084a699E.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hccdeb5e100894e8793b958bfb38478d8r.jpg?avif=close&webp=close"
    ],
    shortDescription: "Electric pipe bending machine for metal tubing.",
    fullDescription:
      "This pipe bender offers precise bending angles and reinforced clamps for workshop and installation use.",
    rating: 4.6,
    isNew: true,
    price: 780,
    specs: {
      "Bending Capacity": "1 inch",
      "Motor Power": "1.2kW",
      "Bending Range": "0–180°",
      "Supported Materials": "Steel, Aluminum"
    }
  },
  
 

  // Tools & Measuring
  {
    id: "tool-001",
    name: "Digital Pressure Gauge Pro",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/Hded785978a6d495e99d5abf83c607883F.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H052fb000368a4ac9aadc59d5b829021bY.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hd0367e94d9114e6e8f89f76f6154cbd9Q.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hfa334eaa8a2d41cc8ee7094c467ca9f3A.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5e759b9c0cdc492f81b1f5851b877259U.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4fe84bf7a4c64844a652d217ae0ce4b22.jpg?avif=close&webp=close"
    ],
    shortDescription: "High-precision digital pressure measurement instrument",
    fullDescription:
      "Digital Pressure Gauge Pro provides accurate readings for industrial applications. Features durable casing, multi-unit selection, and data-logging capabilities.",
    rating: 4.7,
    isNew: true,
    price: 389,
    specs: {
      Range: "0–100 MPa",
      Accuracy: "±0.5%",
      Display: "LCD",
      Output: "4–20mA"
    }
  },
  {
    id: "tool-002",
    name: "Industrial Digital Caliper 150mm",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/H604a6ef8e6d34271b0d0c5407487d22en.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/He32ca28eb1964cbba87fda0bb9f285a6j.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H4e025a05af46409892118d640108b195a.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hbb50c771d279411faa990057f87e905cK.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H8b4c3c91001243d39df55bfe2c95dbb72.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4245c5d0be474978b82b562ac5f37ef0A.jpg?avif=close&webp=close"
    ],
    shortDescription: "Digital caliper for precision measurement tasks.",
    fullDescription:
      "This 150mm digital caliper features stainless steel construction, fast response, and high accuracy for machining and inspection work.",
    rating: 4.7,
    isNew: true,
    price: 32,
    specs: {
      Range: "0–150mm",
      Accuracy: "±0.02mm",
      Material: "Stainless Steel",
      Battery: "LR44"
    }
  },
  {
    id: "tool-003",
    name: "Automatic Wire Stripping Tool",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/H86b1e5c2101446e0989cd77e4ab4ff8ab.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hd82bcbeab03748c1b55b1ce6f8fd7b9b3.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hdeedeafc519a4518b2f38abb415b3f17f.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H285e68293d5d4f5cbf3179bd16e9d9b3m.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hbc04eb33999f4da39f7f36f172bd7d2bO.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hd4d3e18422bf4eda9a04c874f426edb2C.jpg?avif=close&webp=close"
    ],
    shortDescription: "Adjustable wire stripper for electrical work.",
    fullDescription:
      "Designed for electricians, this tool automatically adjusts to cable diameter and delivers clean stripping for various wire types.",
    rating: 4.6,
    isNew: true,
    price: 18,
    specs: {
      WireRange: "0.2–6mm²",
      Material: "ABS + Steel",
      Features: "Automatic adjustment",
      Usage: "Electrical wiring"
    }
  },
  {
    id: "tool-004",
    name: "Torque Wrench 1/2-inch Drive",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/H9c7e64dfaa2142f7a2328dca919750bdQ.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H2fe0615884bc4361aff97509017ccca1l.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H7427f8ed944347ae9b940670d97d5055A.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H564c77cd5af74557a05fa3a1676c1e89q.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He14537f09e21430d81a9c0ffba780ca0Q.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hfec9ee1ed5484813974c19702e58fedac.jpg?avif=close&webp=close"
    ],
    shortDescription: "High-strength torque wrench for mechanical work.",
    fullDescription:
      "This 1/2-inch drive torque wrench provides precise torque control for automotive and industrial assembly tasks.",
    rating: 4.7,
    isNew: true,
    price: 42,
    specs: {
      TorqueRange: "20–210 Nm",
      DriveSize: "1/2 inch",
      Material: "Chrome-Vanadium Steel",
      Accuracy: "±4%"
    }
  },
  {
    id: "tool-005",
    name: "Laser Distance Meter 40m",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/H92dd75f3c67f413ea2cd566895d72118O.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H8c7810222e704fffbc1b06a93fcde415Y.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/He9b7f9dea2054357914d03540184e6a7R.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hbb3911a1522346cf85975d9f7aa3d373V.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hc85733d72fb546cca7f2be6117f45586r.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H32bb2c09c9c44be1b58d83f711ef35faB.png?avif=close&webp=close"
    ],
    shortDescription: "Compact laser distance meter for accurate measurements.",
    fullDescription:
      "This device measures up to 40 meters with backlit display, multi-measure modes, and high accuracy for construction and interior work.",
    rating: 4.8,
    isNew: true,
    price: 26,
    specs: {
      Range: "0.2–40m",
      Accuracy: "±2mm",
      Battery: "AAA x 2",
      Display: "Backlit LCD"
    }
  },
  {
    id: "tool-006",
    name: "Multifunction Ratchet Screwdriver Set",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/H7b6d8905a54f48f7b1b20600f2f850f5V.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Ha50b4bc209cc44d59bb642c0abfd1413I.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hcd6a97a69e044d77ab120a800d3411a9g.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H09d1e278596e41cd9dafa27ed04d44ee0.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0769a5fa50464336b5123990c7ae75099.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Ha6306da2d37d4958bc78314d575b036fV.jpg?avif=close&webp=close"
    ],
    shortDescription: "Versatile ratchet screwdriver with 24 bits.",
    fullDescription:
      "This multifunction tool includes a reversible ratcheting handle and hardened steel bits suitable for home or workshop repairs.",
    rating: 4.6,
    isNew: true,
    price: 21,
    specs: {
      Bits: "24 pcs",
      Material: "S2 Steel",
      Handle: "Anti-slip grip",
      Mechanism: "Reversible ratchet"
    }
  },
  {
    id: "tool-007",
    name: "Industrial Clamp Meter 600A",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/Hecc0655b7d3c43f1af0b67eb64402e0av.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H34fffc78944c428f8706a06b217641a1R.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hb91b259d71cb40b98fe91842b890f142L.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H921dade8be7e49e095ec3b62e768d6678.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H70dab7e2551241229e4f7adadbab5193W.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H29e00eccf7914681b79362dc17222064D.jpg?avif=close&webp=close"
    ],
    shortDescription: "Clamp meter for AC/DC measurement.",
    fullDescription:
      "Industrial-grade clamp meter with high-current measurement capability, backlit display, and overload protection.",
    rating: 4.7,
    isNew: true,
    price: 45,
    specs: {
      CurrentRange: "0–600A",
      VoltageRange: "0–600V",
      Accuracy: "±1.5%",
      SafetyRating: "CAT III"
    }
  },
  {
    id: "tool-008",
    name: "Electric Heat Gun 2000W",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/H271c438dc6284c16b3acaf42e982c01aR.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H97879469b627479b9c3ad05c3e80341cx.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hc2c5da70799d4081a4f1e01fe35330aa2.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H00d5ff7ae3764f0c95cfec1280439208v.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hdff5c74adcdb48a7bee495b109a0a47cU.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H665eb14b9f594d2d9022d5dbcd04d935H.png?avif=close&webp=close"
    ],
    shortDescription: "High-power heat gun for industrial and DIY tasks.",
    fullDescription:
      "2000W heat gun with dual temperature modes, used for shrinking tubing, paint removal, and surface treatment.",
    rating: 4.5,
    isNew: true,
    price: 28,
    specs: {
      Power: "2000W",
      Temperature: "350–600°C",
      Airflow: "250–500 L/min",
      CableLength: "1.5m"
    }
  },
  {
    id: "tool-009",
    name: "Magnetic Base Drill Press 1200W",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/S5bde758978f84a8194ece10165712539B.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Sd332b4082a64497e9b01475caccf0a91u.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Sa21903b16d7d46528f2c653a58bc7dd0z.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Sefae922793d442d6ab3ab68db7ba8afbj.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Seb1ab85f99194fcaac45f1c5855cd8cdr.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/S3db872cc39264814abe545f6e826d075S.jpg?avif=close&webp=close"
    ],
    shortDescription: "Portable magnetic drill for steel drilling.",
    fullDescription:
      "This 1200W magnetic base drill provides strong adhesion and smooth drilling for heavy steel plate work.",
    rating: 4.6,
    isNew: true,
    price: 389,
    specs: {
      Power: "1200W",
      DrillDiameter: "12–50mm",
      MagneticForce: "13,000N",
      Speed: "500 RPM"
    }
  },
  {
    id: "tool-010",
    name: "Electric Impact Wrench 800Nm",
    category: "tools",
    image: "https://s.alicdn.com/@sc04/kf/Hc37fcfb690094d28ad4047f0b84351a9v.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hf306824613b5461d9634b42d28ef3df4O.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H23464ff668b740538ea9f0b4057c4bc96.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4682528f73564b4d82e3bfd21123c484f.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H65992bcb516b4fb68c6815f16caf54c4l.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H95ac635570a74cd38360237d05a0112aM.jpg?avif=close&webp=close"
    ],
    shortDescription: "High-torque impact wrench for automotive repair.",
    fullDescription:
      "Electric impact wrench with 800Nm torque delivers strong fastening power for lug nuts, bolts, and mechanical assembly.",
    rating: 4.7,
    isNew: true,
    price: 72,
    specs: {
      Torque: "800Nm",
      Speed: "2800 RPM",
      Power: "900W",
      DriveSize: "1/2 inch"
    }
  },
  
  


  // Motors & Components
  {
    id: "comp-001",
    name: "Servo Motor Drive System",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/Haf63b03b47654c808573a6b5871036a2U.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H46d961de86d347f9953957619441c434D.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H1a3daf7e509b432992cab16a8eb230e2W.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H496d68ede2004b82b7e968a710fbf343n.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H25a945f97d6e498c8c8522e2432a05648.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H889538528b2845ba8d366c773f94b56es.jpg?avif=close&webp=close"
    ],
    shortDescription: "High-performance servo motor with precision drive control",
    fullDescription:
      "Servo Motor Drive System delivers precise motion control for automation and CNC applications, offering high torque, fast response, and accurate speed regulation.",
    rating: 4.8,
    isNew: true,
    price: 1549,
    specs: {
      Power: "400W",
      Voltage: "220V",
      Torque: "1.27 Nm",
      Encoder: "2500 PPR"
    }
  },
  {
    id: "comp-002",
    name: "Stepper Motor NEMA23",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/Hacfd223dca08482eb05913d060844eefM.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Ha8d495d283564dd8853fb9e3ce380c947.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hb996cfaea9724d829e689f0127db9d3c9.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9028851ddde0459fb6a33df361c4f3028.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H95191d4638a24750be0bd7750e72b8cdC.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1f0946ec72254a0a8dd09a82e0a44547A.jpg?avif=close&webp=close"
    ],
    shortDescription: "High-torque stepper motor for CNC and automation.",
    fullDescription:
      "NEMA23 stepper motor provides stable torque output and reliable performance for milling machines, 3D printers, and robotics.",
    rating: 4.7,
    isNew: true,
    price: 89,
    specs: {
      StepAngle: "1.8°",
      HoldingTorque: "1.9 Nm",
      Current: "3A",
      ShaftDiameter: "8mm"
    }
  },
  {
    id: "comp-003",
    name: "Linear Motion Guide Rail Set",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/Hd3dead161a59488dbb5a2e8d3ad9c548o.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H17c852a556234dbda135f1ec6aeb89a50.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H8cfdfcdc5d854d0695beeafa5ccf517bL.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7fb498eaa0b74535b820b2142108d5a8x.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H50ce45afce054327b3fe6b114b589bb7Z.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H684062634ace4356968e3afa25aee6adH.jpg?avif=close&webp=close"
    ],
    shortDescription: "Linear rail with carriage for precision motion systems.",
    fullDescription:
      "Guide rail set designed for CNC routers and automation platforms, offering smooth, low-friction linear motion.",
    rating: 4.6,
    isNew: true,
    price: 112,
    specs: {
      RailLength: "400mm",
      Material: "Carbon Steel",
      CarriageType: "Ball Bearing",
      Accuracy: "±0.02mm"
    }
  },
  {
    id: "comp-004",
    name: "Ball Screw Transmission Kit",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/H0fd8fe20eb2148e19b9b2be994128abct.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hf0eb17fb1b3741cbbc94ff50156e96ddx.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hd1cd54c587614d8288575ed4ed22dbd38.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7232f00d2884458e83158251daf3e9e0f.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hec3775a5ecfe426e991197b7caef9b705.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H36dcdffc909b4cf894e70c0f7ed762b56.jpg?avif=close&webp=close"
    ],
    shortDescription: "Ball screw assembly for high-precision motion transfer.",
    fullDescription:
      "The ball screw kit offers high rigidity, smooth transmission, and excellent repeatability—ideal for CNC machinery.",
    rating: 4.7,
    isNew: true,
    price: 139,
    specs: {
      ScrewDiameter: "16mm",
      Pitch: "5mm",
      Material: "Alloy Steel",
      NutType: "Ball Nut SFU1605"
    }
  },
  {
    id: "comp-005",
    name: "Industrial Power Supply 24V 20A",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/H05c12d4121484374b74eaf5842967acbN.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H2ae6c2eaab454b229950f79557d008c1d.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H594faa645ffe4723ae49f475159606cfL.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf74938ec5e9840e6b0df6886abb2a7e1H.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H77e650d4a57d42c6bbc099acd7af909aY.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He665d33b5a134d038c01ee1c9587512by.jpg?avif=close&webp=close"
    ],
    shortDescription: "Stable switching power supply for industrial equipment.",
    fullDescription:
      "This 24V 20A PSU provides overload protection, stable output, and excellent heat dissipation for continuous operation.",
    rating: 4.6,
    isNew: true,
    price: 48,
    specs: {
      OutputVoltage: "24V",
      OutputCurrent: "20A",
      Efficiency: "88%",
      Protection: "OVP/OCP/OTP"
    }
  },
  {
    id: "comp-006",
    name: "Machinery Control Panel HMI",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/H2cb48a76d0f84d42a5b6b1ed0d6f00e7n.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Ha5b7fbebec354bce9665000750ac66aaJ.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hdccb92e4cd4140dea862bd2c3f4f1ae0L.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf761ccfb76384ba794d7279d952b84625.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H7fd7a333f6404169a4c2d4c3c8870b22o.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5d695fb793a246238b35a440472d9efaN.jpg?avif=close&webp=close"
    ],
    shortDescription: "Touchscreen HMI for industrial equipment control.",
    fullDescription:
      "Programmable HMI panel with responsive interface, supporting automation protocols for factory and machinery systems.",
    rating: 4.7,
    isNew: true,
    price: 268,
    specs: {
      ScreenSize: "7 inch",
      Resolution: "800x480",
      Voltage: "24V",
      Interface: "RS485 / Modbus"
    }
  },
  {
    id: "comp-007",
    name: "CNC Spindle Motor 1.5kW",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/Ha671e5feb70744919927fe949fa165da6.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hefdf1cf963f1423ab33a111718bd2ecdH.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H2cf6d37e58174731ad626b27039d82a6Q.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H3ecf9199df344659b70b9e4ca0419ffdI.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hefee18cbb6e344629ad84df320c06e62K.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H8172bc1fdfce46008f9baef77d5033dcX.png?avif=close&webp=close"
    ],
    shortDescription: "Water-cooled spindle motor for CNC routers.",
    fullDescription:
      "1.5kW spindle offers low noise, stable speed, and long service life—ideal for wood, acrylic, and light metal cutting.",
    rating: 4.8,
    isNew: true,
    price: 189,
    specs: {
      Power: "1.5kW",
      Cooling: "Water",
      Speed: "24000 RPM",
      Collet: "ER11"
    }
  },
  {
    id: "comp-008",
    name: "Proximity Sensor M18 Inductive",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/H8bb921b71dbb4f88b179b567240ca3fbP.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H5b6e71a163824d5ca8eb548bc5ea3fd3W.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hb6eb428f9be24a86b168f9731dc67772L.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb0c55c0cbc0a4b128fc7e3b3cf2e2cbe8.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb22ca5d2bee946b9bb88226bab5007466.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H126b37598bff40358cb33b44bba1dd22R.jpg?avif=close&webp=close"
    ],
    shortDescription: "Inductive proximity sensor for automation systems.",
    fullDescription:
      "Reliable M18 sensor detects metal objects with high repeatability, suitable for conveyors, robotics, and machinery triggers.",
    rating: 4.6,
    isNew: true,
    price: 12,
    specs: {
      DetectionDistance: "8mm",
      Voltage: "6–36V DC",
      OutputType: "NPN/NO",
      Material: "Nickel-Plated Brass"
    }
  },
  {
    id: "comp-009",
    name: "CNC Stepper Motor Driver 4A",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/HTB1rvn.XBKw3KVjSZTEq6AuRpXak.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/HTB1DGr5XvWG3KVjSZFgq6zTspXau.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/HTB1V3H4XwaH3KVjSZFpq6zhKpXaW.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/HTB1PKv4XwmH3KVjSZKzq6z2OXXaS.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/HTB1x9GWdlGw3KVjSZFDq6xWEpXae.jpg?avif=close&webp=close"
    ],
    shortDescription: "Micro-stepping motor driver for CNC and robotics.",
    fullDescription:
      "Compact driver with multiple micro-step settings, smooth operation, and stable current for NEMA motors.",
    rating: 4.7,
    isNew: true,
    price: 36,
    specs: {
      Current: "1–4A",
      Voltage: "12–48V",
      Microsteps: "1–128",
      Protection: "Over-current / Over-heat"
    }
  },
  {
    id: "comp-010",
    name: "Industrial Relay Module 8-Channel",
    category: "components",
    image: "https://s.alicdn.com/@sc04/kf/Hda57499bc00d4158a1af3971a7425f40m.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hb8da79a2e96b44598f32b12a1f5d174dI.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H0b035266dcca4aa4a505c7e8b8b98bf5p.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H43c9014d2d864024a19553eec77941c3D.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hdd40b1d988cd4b29997d796c84cb589cK.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5e621e3ffee44fadb6eb37d8816d15e0p.jpg?avif=close&webp=close"
    ],
    shortDescription: "8-channel relay module for automation projects.",
    fullDescription:
      "This relay board controls high-voltage equipment through microcontrollers, suitable for factory automation and smart devices.",
    rating: 4.6,
    isNew: true,
    price: 22,
    specs: {
      Channels: "8",
      Voltage: "5V Input",
      LoadSupport: "250V AC / 30V DC",
      Isolation: "Optocoupler"
    }
  },
  

  // Electrical Equipment
  {
    id: "elec-001",
    name: "Industrial Network Switch",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/A426ceed0742448c5bd486026944ded2fa.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/A4b540973837644519001088618cba3b2p.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Aed0ecc0ac1b44b4fbd34654448ee6af1P.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Abbd012ce5590430f84c16c5ab98386d1h.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/A2b98036577014a28a1d00f9d5bb45d4fa.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Ab4a4066d60f840a9b8827365ccc3375cn.jpg?avif=close&webp=close"
    ],
    shortDescription: "Managed network switch for industrial Ethernet applications",
    fullDescription:
      "Industrial Network Switch provides reliable network connectivity for automation environments. Features PoE support, rugged design, and wide-temperature operation.",
    rating: 4.7,
    isNew: true,
    price: 1459,
    specs: {
      Ports: "16 x 1Gbps",
      PoE: "Yes (8 ports)",
      Management: "Web/SNMP",
      Protection: "IP30"
    }
  },
  {
    id: "elec-002",
    name: "Smart Power Distribution Unit",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/H85e0c978699e4a858e3c90ac5f19a3b0L.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hbadcdf71283c45fab6e371423e773856H.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hfd08d657269e4a1e93bbc67b0768463cs.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hae864c7737774fe8bac60bd9a61713afe.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He8742e16884e4be8b059201c7a612dc5V.png?avif=close&webp=close"
    ],
    shortDescription: "Rack-mounted PDU for industrial and server systems.",
    fullDescription:
      "Smart PDU provides remote monitoring, overload protection, and segmented power control for factories and data racks.",
    rating: 4.6,
    isNew: true,
    price: 329,
    specs: {
      Outlets: "8",
      InputVoltage: "110–250V",
      Monitoring: "Web-based",
      Protection: "Overload/Surge"
    }
  },
  {
    id: "elec-003",
    name: "Three-Phase Motor Starter Panel",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/H86445c43e9974f06a2c1919d78d50fa4f.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H6b641e2acd464bb8bc28aba0dff423ecM.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H9087cf4e72b74e78a6b052a4ea77be42c.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H3a70b11adb3a4179b4d1bff56629dcc6A.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf3ca8652be814b42a17abe01c053fd2cl.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1a076a32a2b3435dbcfe4ddd67a75eb7b.jpg?avif=close&webp=close"
    ],
    shortDescription: "Starter panel for industrial AC motors.",
    fullDescription:
      "Provides stable motor starting with overload protection, control indicators, and heavy-duty relays for factory environments.",
    rating: 4.5,
    isNew: true,
    price: 489,
    specs: {
      Voltage: "380V",
      Phases: "3",
      Protection: "Overload/Short Circuit",
      Material: "Cold-rolled Steel"
    }
  },
  {
    id: "elec-004",
    name: "Electric Control Cabinet 24V",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/Hde3490cda61d4a41b366d2dedbbc0381g.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hac9fa9ab5b034a71ba2b4ed3bc0edd75y.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hf28ed730e7394f8dbbf734e091068e83K.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0ea88c7f90774eb38dd50324298e388f3.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H8a77b718dccf4bba9fb3f3a60424e96fs.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He015aa6a8cd5468cacf7405087dbed65W.jpg?avif=close&webp=close"
    ],
    shortDescription: "Compact control cabinet for automation.",
    fullDescription:
      "Ideal for small automation setups, featuring solid-state relays, wiring terminals, and clear functional layout.",
    rating: 4.6,
    isNew: true,
    price: 259,
    specs: {
      Voltage: "24V",
      Material: "Steel",
      Protection: "IP20",
      Interface: "DIN Rail"
    }
  },
  {
    id: "elec-005",
    name: "Industrial Power Inverter 3kW",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/H26d81cb381234a8eb148ebe1b0f8a43dL.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hee4b629c9dcd46c79b4c1d1fa89fa4b2v.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hdfa322f36e074554bc757db0696421e9t.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9552c0745d944a2ca90081a63cdb86ce8.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H82a6ae0685c8497b8cd942ffd19f1903K.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4b47003ceeac4fd28e38e015b7f58e90R.jpg?avif=close&webp=close"
    ],
    shortDescription: "DC to AC inverter for industrial machinery.",
    fullDescription:
      "3kW inverter ensures continuous AC output with high efficiency and stable performance for motors and controllers.",
    rating: 4.7,
    isNew: true,
    price: 615,
    specs: {
      OutputPower: "3000W",
      VoltageInput: "48V DC",
      OutputVoltage: "220V AC",
      Efficiency: "92%"
    }
  },
  {
    id: "elec-006",
    name: "Smart Breaker Monitoring Module",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/H6e4d5f68258f439f82db3bf55257beaeb.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hbc79efe61bd14e938b1b6a400b21b8ced.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hed6086e52bee46bda29aec1eee63bfc60.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H752c44f20c524a86ad25019fd0c68cc4I.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H2971e249fd6b4b63b264ac9e6ee35f1bD.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H34c90449053b4b6cbab4c7e600ed091fR.jpg?avif=close&webp=close"
    ],
    shortDescription: "Remote monitoring module for electrical breakers.",
    fullDescription:
      "Provides real-time breaker status, load readings, and fault alerts with industrial protocol compatibility.",
    rating: 4.6,
    isNew: true,
    price: 139,
    specs: {
      Voltage: "12–24V",
      Communication: "RS485/Modbus",
      Monitoring: "Current/Trip Status",
      Mount: "DIN Rail"
    }
  },
  {
    id: "elec-007",
    name: "Industrial Relay Contactor 40A",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/H316fa9c76d8c4900982d635a074c9124j.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H319d2887498e4f99a9fd10e2436fca5b6.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hc619f0818d26470889e6261ec1400e6ag.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf2584f918f3f4e85adc4509ba5cdd7f7D.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1ccf0fb00ca649f98d8cdabf0a79bfd1L.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb4ad4780828d419aaed03fa4cf4254a91.png?avif=close&webp=close"
    ],
    shortDescription: "Reliable AC contactor for motor & load control.",
    fullDescription:
      "Suitable for switching motors, heating elements, and industrial loads with long mechanical life and stable operation.",
    rating: 4.7,
    isNew: true,
    price: 49,
    specs: {
      Current: "40A",
      CoilVoltage: "24V/110V/220V",
      Poles: "3-Pole",
      Protection: "Thermal Overload"
    }
  },
  {
    id: "elec-008",
    name: "Industrial Fuse Box 12-Slot",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/H684311418a444b84a58ae256980fd87dJ.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H376289427e5a4f76bc4050673611ece2g.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hf76261f07c6c41fca4c763177c39d417L.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb2d7865e3c6448a0a4314879d28ae4b1C.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H84964563c71d4ada8bf39ab84034f6716.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Ha57d7e7280a945dd97511e79198237a1a.jpg?avif=close&webp=close"
    ],
    shortDescription: "Fuse distribution box for equipment protection.",
    fullDescription:
      "Includes 12 fused circuits with clear cover and durable terminals for industrial machine and panel installations.",
    rating: 4.5,
    isNew: true,
    price: 33,
    specs: {
      Slots: "12",
      Voltage: "250V",
      Material: "ABS + Copper",
      Mount: "Panel Mount"
    }
  },
  {
    id: "elec-009",
    name: "DIN Rail Mounted Power Supply 12V",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/Hbaaf843c3d094ec38f6c4ff55625aa73N.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hca593ac1a2f540ecac4451beeea94c76D.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H0c5e69928fc44f42ae1635cb7af90620x.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H0e2832afe0c54b0e8237092fcf8088f4v.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He8331f8595a24807a5d1b331a0529d2fM.jpg?avif=close&webp=close"
    ],
    shortDescription: "Compact power supply for electrical panels.",
    fullDescription:
      "Efficient and reliable 12V DIN rail PSU with overload, short circuit, and thermal protection.",
    rating: 4.6,
    isNew: true,
    price: 28,
    specs: {
      OutputVoltage: "12V",
      OutputCurrent: "5A",
      Efficiency: "85%",
      MountType: "DIN Rail"
    }
  },
  {
    id: "elec-010",
    name: "Industrial IoT Sensor Gateway",
    category: "electrical",
    image: "https://s.alicdn.com/@sc04/kf/Hde37fa067975475090d9c01ec5b47a690.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H10912af1c6aa48a08b6b2cbb0665a3c6A.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hcf68ca4aa8ab410d89513b6c93ee0ac7a.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hdfaa301e42e5401a8f36f2e6fc6d338an.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6ba4e0fd2da04d35a109d17c95f4fb84p.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hbda5e5ef56934fd2b4573101cd4d296cR.png?avif=close&webp=close"
    ],
    shortDescription: "IoT gateway for industrial sensor networks.",
    fullDescription:
      "Collects and transmits data from sensors to cloud or SCADA systems, supporting multiple communication protocols.",
    rating: 4.7,
    isNew: true,
    price: 199,
    specs: {
      Communication: "Ethernet / RS485 / Modbus",
      Voltage: "12–24V",
      Protocols: "MQTT / TCP",
      Material: "ABS Industrial Grade"
    }
  },
  
 

  // Specialty Tech
  {
    id: "spec-001",
    name: "Laser Engraving System",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/Hba9c4e9e0b0c4db399a03413300a8f8fM.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hecb55aada94a49f883ad1ecb26b12d87k.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hcac3766f743a42bb9277769bfc359ef0w.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H3ca67345137f4c9797c9088d83fd09fff.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9aee6a9093104afc9ad8372da4b1811f1.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4f1c1ca01a5f43de84c1ec01670a0410o.jpg?avif=close&webp=close"
    ],
    shortDescription: "Precision laser engraving and cutting system",
    fullDescription:
      "Laser Engraving System provides accurate cutting and engraving for wood, acrylic, leather, and metals. Ideal for crafts, signage, and industrial marking.",
    rating: 4.7,
    isNew: true,
    price: 3699,
    specs: {
      "Laser Power": "20W",
      "Wavelength": "450nm",
      "Work Area": "400x400mm",
      "Materials": "Wood, Acrylic, Leather"
    }
  },
  {
    id: "spec-002",
    name: "Industrial Label Printing Machine",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/H8710554ac9da40d1a19527b30bd789aak.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hcd473cd9119942a2a3bed4c4b205c841S.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hd09a79df12bd4c8586f06a88f1c0d49dg.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6b864cfdfe7c4dad9f83d80902970aa6T.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H78418f8ac4e2420d89cdff92a8691ab9X.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H5507833799194c13b1d4ed32bd18f450G.jpg?avif=close&webp=close"
    ],
    shortDescription: "High-speed industrial label and barcode printer.",
    fullDescription:
      "Designed for warehouses and factories, this system prints durable labels with thermal transfer technology and network support.",
    rating: 4.6,
    isNew: true,
    price: 890,
    specs: {
      Resolution: "300 DPI",
      Speed: "150mm/s",
      Connectivity: "USB/Ethernet",
      MaterialSupport: "Labels, Tags, Barcodes"
    }
  },
  {
    id: "spec-003",
    name: "Portable Fiber Laser Marking Machine",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/H366c36bc624f48488b2e80801c37232bE.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H8f08c244949044f3ac84549188e1ad2d5.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H9466ab25bd534f70b1c5718193443477a.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6d73a720936b4ddaa55c46bcf6cd9a04B.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hef29de3b63e24b5489c4324a10ca2af56.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H507bb371f94c41a693b00c6cbe6c2060F.png?avif=close&webp=close"
    ],
    shortDescription: "Fiber laser marker for metals and plastics.",
    fullDescription:
      "Offers deep marking and smooth engraving with high-speed galvanometer technology. Excellent for jewelry, tools, and industrial components.",
    rating: 4.8,
    isNew: true,
    price: 2650,
    specs: {
      "Laser Power": "20W",
      "Marking Speed": "7000mm/s",
      "Lifespan": "100,000 hours",
      "Materials": "Steel, Aluminum, ABS"
    }
  },
  {
    id: "spec-004",
    name: "UV Flatbed Mini Printer",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/Hc396ae6fe870439b83fbe552997b9e56S.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H4e96b1bc79304161bbcadaa01358c372Z.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hd60a993cc9c04f28a7828187a7318e18G.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6359f06fa44145e7ac8f2b9318353470i.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H070196f45e0a459ea1ea8f20957e3a2bd.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb715a3a23b4642559dbba5b968456c14m.jpg?avif=close&webp=close"
    ],
    shortDescription: "Compact UV printer for small object printing.",
    fullDescription:
      "Prints on phone cases, badges, gifts, and custom products using durable UV-curable inks.",
    rating: 4.6,
    isNew: true,
    price: 1390,
    specs: {
      Resolution: "720x1800 DPI",
      InkType: "UV Ink",
      WorkArea: "180x280mm",
      Connectivity: "USB"
    }
  },
  {
    id: "spec-005",
    name: "3D Filament Extruder Machine",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/Habf1de07122e4df6b7f4c882a5e0f32ad.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H36e63bdf54944e49bd9653aed4783c2fX.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H2a8bc5cd176249978f4bb2b716351fedb.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6a0991f439274907892c7860d5b9fcf2X.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H91bdc1399fa047e58fdd4cdc2b83e0a1x.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H4f21434b9ee9461aa48e5848633e228fE.jpg?avif=close&webp=close"
    ],
    shortDescription: "Filament extruder for producing 3D printing material.",
    fullDescription:
      "Allows recycling and production of PLA, ABS, and PETG filament with precise diameter control.",
    rating: 4.6,
    isNew: true,
    price: 1990,
    specs: {
      Materials: "PLA, ABS, PETG",
      OutputRate: "1–2kg/h",
      Power: "1500W",
      DiameterTolerance: "±0.03mm"
    }
  },
  {
    id: "spec-006",
    name: "Industrial Vacuum Packaging Machine",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/Hd7d155c441134663beb3de2f7170a076x.png?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Heb855f2f7b0a4b02a9c5aa4762f4216bL.png?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H6dd60d5945c14fbca58d570125ddd79eD.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H6e785bd3aa84447aaea19e331fe4d333O.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H8cdf035b21234db8af0dbbe3c39d2534x.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H09fef1b85bc54396bc0e5850b51ae95e4.jpg?avif=close&webp=close"
    ],
    shortDescription: "Chamber vacuum sealer for food & industrial goods.",
    fullDescription:
      "Creates airtight packaging with strong sealing for storage, preservation, and shipping of sensitive products.",
    rating: 4.5,
    isNew: true,
    price: 799,
    specs: {
      SealLength: "400mm",
      ChamberSize: "420x360x90mm",
      PumpPower: "750W",
      Material: "Stainless Steel"
    }
  },
  {
    id: "spec-007",
    name: "CNC Hot Wire Foam Cutter",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/H08e7ad9d6cda45c2ae85bb644f4e8c54s.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H830e864aac1349eca28e99df7d5034faE.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hf9c9b5ea3f6d4d70b32ecc7b1e0b15079.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf8741fe2c3f649b785c442bba631b998W.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hffea415996bd4fe7b479430184874bc97.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/He2aaa731c3e04278a64a0752f2db05915.jpg?avif=close&webp=close"
    ],
    shortDescription: "CNC foam cutting machine for model making.",
    fullDescription:
      "Cuts EPS, XPS, and foam boards with heated wire technology ideal for architectural models and packaging.",
    rating: 4.7,
    isNew: true,
    price: 2890,
    specs: {
      WireTemp: "300°C Max",
      WorkArea: "1000x600mm",
      Material: "EPS/XPS Foam",
      Control: "PC USB"
    }
  },
  {
    id: "spec-008",
    name: "Automatic Screen Printing Machine",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/H2d689652ccd44ac98c20f030a2018e44y.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/H4c387cc690ce4609b9c2ab21c9a5302fE.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Haddbc87ef9f94118882f3a4e5b93d2f6E.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hb798618c948e415c8478ec58193b36e8W.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Habe9e7239ac74f12a925a6b87e46ad614.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Hf35af78d35684263919a32d3083e168fl.jpg?avif=close&webp=close"
    ],
    shortDescription: "Semi-auto screen printer for packaging and electronics.",
    fullDescription:
      "Provides precise ink application on flat surfaces such as boxes, metal sheets, and PCBs.",
    rating: 4.6,
    isNew: true,
    price: 2150,
    specs: {
      PrintArea: "300x400mm",
      Speed: "1200 pcs/hr",
      Power: "800W",
      FrameAdjust: "3-Axis"
    }
  },
  {
    id: "spec-009",
    name: "CO₂ Laser Cutting Table",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/H03a3026e8f0f4a0cbed58b20335337fbY.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hd9449a1f8c2e4dcd9e3ecf4b4e2255d7W.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/H68674c45c8584206aa2219ca5c7f8662J.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H3c1a6b5ad93b4d16b8529cd7a7818ac3O.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H1d96b70efe5d42719cd6ba3a27a081414.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H9d7f83078ab646e99ddb07e8133c7920T.jpg?avif=close&webp=close"
    ],
    shortDescription: "CO₂ laser table for cutting plastics and wood.",
    fullDescription:
      "Offers strong output for cutting acrylic, MDF, leather, and packaging materials with stable beam performance.",
    rating: 4.7,
    isNew: true,
    price: 4590,
    specs: {
      LaserPower: "100W",
      WorkArea: "600x900mm",
      Cooling: "Water Cooling",
      CompatibleMaterials: "Acrylic, MDF, Leather"
    }
  },
  {
    id: "spec-010",
    name: "Rotary Pad Printing System",
    category: "specialty",
    image: "https://s.alicdn.com/@sc04/kf/H545187dc3bc243abb3dbf86a654db75dC.jpg?avif=close&webp=close",
    imageHover: "https://s.alicdn.com/@sc04/kf/Hd426db9b8b054d56a414c8caf15a1144Q.jpg?avif=close&webp=close",
    image_gallery: [
      "https://s.alicdn.com/@sc04/kf/Hf4ae1673b4e5485cad8d7c073855d5d48.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/Haf4c2502450049aaae6ec3908429f055w.png?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H72b7fb2f66734472823a7112b986306fw.jpg?avif=close&webp=close",
      "https://s.alicdn.com/@sc04/kf/H61befbb293204f8481512010270685748.jpg?avif=close&webp=close"
    ],
    shortDescription: "Rotary pad printer for cylindrical and curved products.",
    fullDescription:
      "Prints logos and labels on bottles, tubes, pens, and mechanical parts using high-precision pad transfer technology.",
    rating: 4.6,
    isNew: true,
    price: 1890,
    specs: {
      PrintDiameter: "10–120mm",
      Speed: "800 pcs/hr",
      InkType: "Solvent Ink",
      MaterialSupport: "Plastic, Metal, Glass"
    }
  }
  
];

// Helper function to get products by category
export const getProductsByCategory = (category: string) => {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
};

// Helper function to get product by ID
export const getProductById = (id: string) => {
  return products.find((p) => p.id === id);
};

// Helper function to search products
export const searchProducts = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.shortDescription.toLowerCase().includes(lowerQuery) ||
      p.fullDescription.toLowerCase().includes(lowerQuery)
  );
};

