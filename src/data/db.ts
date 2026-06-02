export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  price: number;
  priceFormatted: string;
  details: string;
  description: string;
  images: string[];
  finishes: { name: string; hex: string }[];
  specifications: Record<string, string>;
  sustainability: string;
  features: string[];
  recommendedPairings: string[]; // Product IDs
}

export interface ProjectShowcase {
  id: string;
  title: string;
  category: string;
  location: string;
  brands: string;
  image: string;
  description: string;
  productIds: string[]; // Products used in this show room
}

export const PRODUCTS: Product[] = [
  {
    id: "jaquar-elara",
    title: "Elara Architectural Single Lever Faucet",
    brand: "Jaquar",
    category: "Faucets",
    price: 99200,
    priceFormatted: "Rs. 99,200",
    details: "Lead-Free Brass • Ceramic Disc • Air-Mix Technology",
    description: "Designed for the modern sanctuary, the Elara series combines sculptural aesthetics with Jaquar's heritage of water technology. Featuring a diamond-cut finish and SilkMove ceramic cartridge for effortless control.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhcSJBat_cUHRgno4CEPUUSuIxJlIjPo8RU4TW_LtD2NVz0fpcicE1mwft-Sz2AhGU9bNvXYp08EZliIXTrQuU4cQ_mGxR1Chv-vTjXhwQlF1vWgWJWFC423BguobwUDTQRH_860Bo0SuXKvgRStPRkWA9spCFaB0SyVGd3O_1LKRkUB0xV2F_owxkfi7LfKcLDMXMCLiYevUg0ziVs29-dXhJeZjFZUWPdchGw0Gt3J2lDOakX3G9ZQtiPxINx18U7q06X51Dw8IA",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBrTpS6m917N7nTJFLMhH3aLC4UaPiLt3kZtzt_KTBOueKGzwHPFj4G6OZYOlAnRiO_30zIneCoplL1xqistcOyTDWqVuDcJI5jr6ukojAY2kKnzHjGgvAG2JiW_JpeDsYPBMy-qtSvav8_Sl9wwBvx8Fibg7WxBY4iRn_5KU9XPWh0bH_j4Y8RtXc47dtFSdwzeNX6JgTsAmiU556fV_uyAhfMqr8QN_KstISa2Pbr86hYWgaPJ-HoCn1CII8PigtXDntVodkpIfsn",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ocPhPNJ3244UdYkLs1vu2ggOkskGRPub1jdCjwiSB-N63KtBms2pOY6xYdMa32vqC6kB-IAvpi0OO1oAkXkjAuhMV0O5z73ZAAEvKKwBSv26VKFPnzxXrszvA_DS-_xEsmUHd6fRK0RPTA4QFY4zQDVv1r7pk1DFIXj4sHntmjE7klA-8cShpGkZkvOsFRx6cO0bMRKeGJISOQdLdE7lhABN2Bz5y3nWu2gcx40PMNQZJG6FWVGWmswDkOfPHOx68weeK9focmhJ",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCy96mxJEdGSrsV1fFtg_gE0sqtUMHIuMXaHFhF40IL7R7JpnWJBPy4elEnYdEA2OqS4PoR8JojmZdiJz1faUPKtR4IVL4HbiRsin8V5_Yz0TF47LuFDySF2jvN2TgVmDC-s-Woj2_b0OQTfmBjklUKgBdyMbfNYRzC2Qa8v6Fonu3EkdshgfEuZBpvXwBwsd3GOxRzv-oH5mhXw1-t26wLo5ElB5vmWDLt9VAYyvz601BG8JmTuC-xPvOqBDpkhVB5jmjJOsHhYE3X"
    ],
    finishes: [
      { name: "Brushed Nickel", hex: "#E2E8F0" },
      { name: "Matte Black", hex: "#1A1C1E" },
      { name: "Rose Gold", hex: "#F5D485" },
      { name: "Chrome", hex: "#F8F9FA" }
    ],
    specifications: {
      "Flow Rate": "1.2 GPM (Eco-Smart)",
      "Spout Height": "210mm",
      "Installation": "Single Hole / Deck Mount",
      "Warranty": "10-Year Manufacturer",
      "Material": "Dezincification Resistant (DZR) Brass"
    },
    sustainability: "This product utilizes Jaquar's Air-Mix technology, reducing water consumption by 30% without compromising pressure. LEED certified compliant.",
    features: ["Air-Mix Aerator", "SilkMove Cartridge", "Corrosion Resistant Finish"],
    recommendedPairings: ["cera-wall-basin", "accessories-towel-rail", "accessories-backlit-mirror"]
  },
  {
    id: "toto-neorest",
    title: "Neorest AH Smart Toilet",
    brand: "TOTO",
    category: "Toilets",
    price: 340000,
    priceFormatted: "Rs. 3,40,000",
    details: "Self-Cleaning • Dual Flush • Heated Seat",
    description: "The pinnacle of hygiene and intelligence. TOTO's flagship smart toilet features an integrated bidet system, automatic lid, Actilight cleaning technology, and an advanced heated seat configuration designed for unmatched spatial comfort.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJuF1uLS9XxIkJ4AOpifv6K9Lz00h6kk1v29jiUjyCf-WM-B-V71sqnAwSoTQmJUIqHFBBtpILeLv9gihLDZin-4FPPRw7IRprQ-1PP1TpyhAihLh5Ln_Ol5ddOjWLqqtyT5NOf4XOBipzaVMBnxFkOW59oXzMLhfdmRDJS7GlKApqK1HaTdPPUfh33OIa0gH9e9MZPqKhfRsNw-RXY7U9NnP-82wbfsCF8XotDJGx6njDdg8F0aWSA92H3InCaB5rmgkY30hXSLqT"
    ],
    finishes: [
      { name: "Cotton White", hex: "#ffffff" },
      { name: "Matte Black", hex: "#1A1C1E" }
    ],
    specifications: {
      "Flush Type": "Tornado Dual Flush (1.0 / 0.8 GPF)",
      "Seat Heating": "Adjustable (5 levels)",
      "Cleaning Tech": "Ewater+ Electrolyzed Spray",
      "Warranty": "5-Year Manufacturer",
      "Power Source": "AC 220V"
    },
    sustainability: "Saves up to 45% water compared to standard 1.6 GPF toilets through intelligent dual tornado flush technology.",
    features: ["Ewater+ sanitization", "Tornado Flush", "Auto Open/Close", "Heated Seat"],
    recommendedPairings: ["jaquar-elara", "accessories-backlit-mirror"]
  },
  {
    id: "hindware-italian",
    title: "Italian Collection Vessel Basin",
    brand: "Hindware",
    category: "Wash Basins",
    price: 28500,
    priceFormatted: "Rs. 28,500",
    details: "Vitreous China • Nano Coating • Easy Clean",
    description: "Crafted from fine Vitreous China, this freestanding vessel sink exhibits organic curves and a luxurious satin sheen. Coated with anti-stain nanotechnology to maintain high standards of cleanliness.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDb9vaFoP6T0CfZNDp5fouVuE_T59Z3fex4lpwhGQ6tT51PcnszXZVDQsCh1GJ4InEOPAvFltTXMUOrKoNxlp7L7r6Ou8qm3ia75-Q7VjLs_GrbgTzqiCn5lGiJR16cPWOLZbmWQL65jyvNtRNjJQnEZIc1Hw3NzyDj3L1rSU_-Bf3pcadbrERmNFwIVW_kDzEA2nr0TALgE-2UXZYezKajFfci_TRCsL1wZ201rvm7cnjvJG0_RZGlR5Aut-9eE8h7OdYbBrQrVPIN"
    ],
    finishes: [
      { name: "Satin White", hex: "#f8f9fa" },
      { name: "Matte Charcoal", hex: "#2E3132" }
    ],
    specifications: {
      "Dimensions": "550 x 420 x 140 mm",
      "Material": "Vitreous China",
      "Overflow": "Integrated",
      "Warranty": "7-Year Manufacturer"
    },
    sustainability: "Manufactured using 100% recyclable organic clay in carbon-neutral kilns.",
    features: ["Nano glaze coating", "Scratch-resistant", "Freestanding design"],
    recommendedPairings: ["jaquar-elara", "prayag-precision"]
  },
  {
    id: "prayag-precision",
    title: "Precision Deck Mounted Faucet",
    brand: "Prayag",
    category: "Faucets",
    price: 18200,
    priceFormatted: "Rs. 18,200",
    details: "Lead-Free Brass • Ceramic Disc • High Flow",
    description: "Combining industrial geometry with everyday performance. Built with premium solid brass and finished with electroplated elements for a long-lasting architectural shine.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAVFpaTSCnQ--SccKD5STfk8Pyn1C-oCKtzlKo2JN4htt7BJ9_ne0ZuOjwOmQiBYiqDGon-howV2i-qUtanzgSnyUrWlrtL00I-MSOtolJ_ttJqHD7ol8tihcMrdF_F-af6ejpbsGXNHP8stx8BU1W1RqmJx1Y60-4Gh3r_0UuKXl_o1zHV9XsWfKbgIrB7Nm4fTVKhOy_DmJHaDmGU7wlEKZpKDd1OdWZA4xck0DNHMRhr9CvWt4Bg4g36H2vKixmlprTGH3h1C1Dv"
    ],
    finishes: [
      { name: "Polished Chrome", hex: "#F8F9FA" },
      { name: "Brushed Gold", hex: "#D4AF37" },
      { name: "Matte Black", hex: "#1A1C1E" }
    ],
    specifications: {
      "Valving": "Ceramic Disc Cartridge",
      "Installation": "1-Hole Deck Mounted",
      "Weight": "1.8 kg",
      "Warranty": "5-Year Manufacturer"
    },
    sustainability: "Features a standard Neoperl aerator reducing splash and cutting water wastage by 25%.",
    features: ["Solid brass construction", "Anti-drip technology", "Smooth lever operation"],
    recommendedPairings: ["hindware-italian", "cera-wall-basin"]
  },
  {
    id: "jaquar-alive",
    title: "Alive Single Lever Faucet",
    brand: "Jaquar",
    category: "Faucets",
    price: 36000,
    priceFormatted: "Rs. 36,000",
    details: "High-Flow • SilkMove Technology • PVD Finish",
    description: "Flowing organic contours paired with precise German-engineered cartridge hardware. A statement piece that elevates any luxury master bath.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuATwRsFbCK1Ad-wfyyvp67bAR8XumIGUjwhvj_F1fjmjbymKiLy1lZdDKIIXAAQK114HmbDJqsfZ9QubxUJX8-1Cw0f94DInjWy_ULzx6bRxUKuIJc3DYdT5t1AbtFzA2oYR8unUBoirSVYNrpfXlE9LGR4y_2jVodeXgcd0WyGTncjJ79pNckjP8TgdYafHwU6h09TzAfYtN05opz7q9kCZjKYyOzAw4uxuiEVzAX9f3eUtLKk9U2NVx2iy-v4HJzxgltHXwQ8OjND"
    ],
    finishes: [
      { name: "Polished Chrome", hex: "#F8F9FA" },
      { name: "Matte Black", hex: "#1A1C1E" },
      { name: "Brushed Gold", hex: "#D4AF37" }
    ],
    specifications: {
      "Cartridge": "Ceramic with SilkMove technology",
      "Flow Rate": "1.5 GPM",
      "Pressure Range": "0.5 - 5.0 bar",
      "Warranty": "10-Year Manufacturer"
    },
    sustainability: "Eco-smart flow limiter limits output automatically, saving gallons over its lifespan.",
    features: ["SilkMove technology", "Mirror finish technology", "PVD coating"],
    recommendedPairings: ["duravit-luv", "toto-neorest"]
  },
  {
    id: "duravit-luv",
    title: "Luv Gold Series Basin",
    brand: "Duravit",
    category: "Wash Basins",
    price: 168000,
    priceFormatted: "Rs. 1,68,000",
    details: "PVD Coating • Sculptural Design • Premium Ceramic",
    description: "Designed by Cecilie Manz, the Luv series combines Nordic purism with timeless elegance. The gold-finished rim adds a luxurious accent to the satin-finished DuraCeram basin.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBmjZvNFQD2dNb77x1pxnstmB0DxcXEX2RXjfeEKIrWgjWvIYez648xwAHD7PkMSyegSBW-vAoOjMRz1F8XvlEHkjMEcvCmcQViBCTruKTrChczhp82ho0kmv3YE4sCa7q9FeNFY55DD9z8zjP-UISOS_UfDWelYdTCdcIE1VmroG02ptrnJbxImX82N_6Dw23qjnCQhMSuiAqaeCtPsQdCpsTFbfE6L8NQ1V-PxJaTUogYw4NZ67NRGwQDfLwchnmvQpjY5-9Vlviv"
    ],
    finishes: [
      { name: "Satin White w/ Gold Rim", hex: "#F5D485" },
      { name: "Satin White w/ Silver Rim", hex: "#E2E8F0" }
    ],
    specifications: {
      "Material": "DuraCeram (High strength ceramic)",
      "Dimensions": "600 x 400 x 135 mm",
      "Mounting": "Countertop Vessel",
      "Warranty": "5-Year Manufacturer"
    },
    sustainability: "DuraCeram allows for thinner walls and less material usage, reducing ecological manufacturing footprint.",
    features: ["Nordic design", "Thin-walled DuraCeram", "Integrated tap platform"],
    recommendedPairings: ["jaquar-alive", "accessories-towel-rail"]
  },
  {
    id: "cera-wall-basin",
    title: "Modern Wall Basin",
    brand: "Cera",
    category: "Wash Basins",
    price: 68000,
    priceFormatted: "Rs. 68,000",
    details: "Space Saving • Anti-Stain Coating • Minimalist",
    description: "A compact, highly geometric wall-mounted washbasin. Perfect for space-conscious powder rooms and urban apartments desiring clean lines and premium aesthetics.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD0BM50n1ifkIDXYGOXacxJUYhZAqnuDvfDpCPBaC6vAuF0Uy-RnEZXK1ni-Zq6K5G2-1sw4b5fcoumL3I-apYgROfoKfytGXpXBW3C-Coqch0v0nQNnboM0W4m_zILpMt2n1vgYCUABgpivzC1AZUtfH6mRh3Cf54ZHXVM6yBYouI0h8MANtlNMRd2duNoGU9DkGJXAzl8am9C0Ne0eehBAH-eHaxIwKfFJADtNFbRkmlsvY85mb6zvddGXg6lb8M6YTSaNC5lPkZt"
    ],
    finishes: [
      { name: "Alpine White", hex: "#ffffff" },
      { name: "Matte Grey", hex: "#c5c6ca" }
    ],
    specifications: {
      "Dimensions": "450 x 320 x 120 mm",
      "Installation": "Wall Hung / Floating",
      "Overflow": "Hidden",
      "Warranty": "7-Year Manufacturer"
    },
    sustainability: "Requires 15% less structural material to manufacture without compromising durability.",
    features: ["Anti-stain coating", "Floating mount", "Compact architectural profile"],
    recommendedPairings: ["jaquar-elara", "accessories-towel-rail"]
  },
  {
    id: "accessories-towel-rail",
    title: "Elara Towel Rail 24\"",
    brand: "Jaquar",
    category: "Accessories",
    price: 13500,
    priceFormatted: "Rs. 13,500",
    details: "Brushed Nickel • Solid Brass • Heavy Duty",
    description: "Designed to match the Elara series faucet. Crafted in durable solid brass with a premium brushed nickel finish, this towel rail incorporates sleek industrial styling and heavy-duty concealed mounts.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC8OIYbCD7FvCZj31Stqb8xOMWqmDbZuaG1hDQY-LzIOYd10-HwKP5DLkcy-vU0rNMes4ki2t7_30EDentoWKY7Y4O7xzzIZN9mvPL1WfUzNk7b1q0dM7b3pawkrlQpbGcuzHnelcttyDlGMLN-VAaRkwBn0g-KOLi3ZDZuP0sMvbLXGe68R5d4GgM4TWxKcniggPhvTSXyRTB0w8oFkWnEW7Q4BFPddFXgYebWXWz0hK74Ts9eixyUVeitXNg12rSe3K234j94k9rV"
    ],
    finishes: [
      { name: "Brushed Nickel", hex: "#E2E8F0" },
      { name: "Matte Black", hex: "#1A1C1E" }
    ],
    specifications: {
      "Length": "24 inches (610mm)",
      "Material": "Solid Brass",
      "Mounting": "Concealed Wall Screws",
      "Warranty": "5-Year Manufacturer"
    },
    sustainability: "100% recyclable heavy brass components designed to last a lifetime.",
    features: ["Concealed wall fixings", "Heavy-gauge construction", "Matches Elara aesthetics"],
    recommendedPairings: ["jaquar-elara", "accessories-backlit-mirror"]
  },
  {
    id: "accessories-backlit-mirror",
    title: "Lumina Backlit Smart Mirror",
    brand: "AURA",
    category: "Accessories",
    price: 38000,
    priceFormatted: "Rs. 38,000",
    details: "LED Backlit • Anti-Fog • Touch Dimmer",
    description: "Bring high-tech luxury into your sanctuary. The Lumina mirror incorporates an integrated dynamic LED strip casting a warm, shadowless glow, alongside built-in defogger elements and smart touch dimming controls.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCqqOtcG3fwGcPO852GiFFfiHhVJjsNNdBunLy1iT1s3QYOWVpNBm-2iI3-OAwFua7uSpl0Za0V973pXXhY-QQ0uTPU_KMI8ywX4j637q-mr-2Stg7KsriNTIkeiBraCMAajRPJuVds9S_FvY7qyf4fPG0x71S5x95ngm_lRde3FN1kOsZWvlVlm8KqmbmYQ8qW20wWIV_cfa0R8dHrHxXBvmyGSf-j5WjeJ0m-G3dMqX1SyqZ8_zR3k2A5jfjGNb_l6xjfi_NOxZZ0"
    ],
    finishes: [
      { name: "Anodized Silver Frame", hex: "#c5c6ca" },
      { name: "Anodized Black Frame", hex: "#1A1C1E" }
    ],
    specifications: {
      "Size": "800 x 800 mm",
      "Lighting": "Adjustable CCT LED (3000K-6000K)",
      "Voltage": "12V LED driver, AC 220V input",
      "Defogger": "Auto-shutoff after 45 mins",
      "Warranty": "2-Year Manufacturer"
    },
    sustainability: "Utilizes energy-efficient high-density LEDs with a rated lifespan of over 50,000 hours.",
    features: ["Anti-fog defogger pad", "Touch sensor control", "Dimmable high CRI LEDs"],
    recommendedPairings: ["jaquar-elara", "toto-neorest"]
  }
];

export const SHOWCASES: ProjectShowcase[] = [
  {
    id: "monolith-residence",
    title: "The Monolith Residence",
    category: "RESIDENTIAL",
    location: "TOKYO",
    brands: "Jaquar, TOTO & Hindware",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDqoy0DhfuIrcSupxSzb6svgLvSdMplvMdoQO5RBW5g8JaAhBhHDwtxAyK8z1qw4gHxRMP98mgRw5KyGAe6HVqS7em7URuzw113FAs5ZpH5s5L-8c9iexv19z4PvKy60oi6vGlC-IAWq86DpShoamu4Ad-kIiz6mlH4R2pNNlXk8VcYM7drKb_Fo3DJAfG-bcQQ4heqidsYuzXw-aPloCERpi9x-__m3n61cMRuAaaKIdGQgS3wjmpNvWBaeO9c2Vqz7eC1zmYpzH4m",
    description: "A dark-themed luxury penthouse layout combining absolute purism with raw concrete details. Highlighting integrated smart systems and concealed wall-mount installations.",
    productIds: ["toto-neorest", "jaquar-elara", "accessories-backlit-mirror"]
  },
  {
    id: "luce-di-marmo",
    title: "Luce Di Marmo",
    category: "PENTHOUSE",
    location: "MILAN",
    brands: "Hansgrohe & Kohler",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpVcI-V5_4FzDvk4nJzmYZx0fVMWQuaVdKLFsfIm4ui6MzPZ8y9-iKzdjANt8oulxdIOaVFNw-vfGTDGZnG3vAqXwBY4jvhzd-5VjH6rb2PFUwP0GEEgWaDpHFo7jImqnTD-CTYG5nm8qZ2QQCN2cs8plUo9Usd-rQvWknBaflEWnyeM3BerP8OqNQts1_2S9UhlzGpnCJTT9b6Wtyh5uQJsC5cfyjN7QIXIVAS54CHOlvY9FuFVcurKl765pPf3euDN03039beXWy",
    description: "Pristine white marble surfaces blended with full-bleed glass windows overlooking central Milan. Spotlighting clean lines and chrome faucets.",
    productIds: ["jaquar-alive", "duravit-luv", "accessories-towel-rail"]
  },
  {
    id: "noir-pavilion",
    title: "Noir Pavilion",
    category: "HOSPITALITY",
    location: "LONDON",
    brands: "Axor & Duravit",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAowpgGh-QIp720Dc5lWMmnXx9O6iHeJYnjUqHvdHtlwUmFgcK-gNWGo4X8Nmp-0oy5qNwlGibxcF7X6NZxYQT9wZxRXZwU4S_2fJMrK-3mZDi0EZO7FvePGtg-IRpHlEsU1M8PYgFDHYgOOx6uu__bbZTmm48f25PMwXr2VJ0PS3uob08BirtE2lTQPjFfe8Ni-cLe57JguztRUZVhOdrhbdnNAmKeHA3aERsD2u3m_8Fz_NFMMbuqw6mWO0TA1KlnapjOVsw1ZNX8",
    description: "An intimate, moody guest suite showcasing low-key indirect lighting and highly textured slate features.",
    productIds: ["duravit-luv", "jaquar-alive", "accessories-towel-rail"]
  },
  {
    id: "alpine-sanctuary",
    title: "The Alpine Sanctuary",
    category: "RETREAT",
    location: "ASPEN",
    brands: "Villeroy & Boch & Prayag",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3KwP-vIdsjU55Ww3E5Ue9GY2IK8_IJSfVcjDWV22GzSSfJHJN4AxujO_clpyp1RgKQqPz1bhpA3zWk0WLJfOV0Edr3hqa3ACdEJtl3THJ30zjaeZ03BtrBgIgQGvPNmJqvZ-Aan3rLF2oTTWkkDgl-5p-MzX4xo-1-PWiERPfa5nGwANMHZTvGpkSEIfmyxZ_g4XRyo9rKT_HMIU-d_5Jqs-t6GuxeBOpsKb-FHmips-p7lEs1K4rjPfWvTch3_09je5w85eq-c9O",
    description: "A warming log cabin retreat that contrasts wooden wall slating against cold metallic fixtures and dark slate accents.",
    productIds: ["prayag-precision", "hindware-italian", "cera-wall-basin"]
  },
  {
    id: "digital-zenith",
    title: "Digital Zenith",
    category: "SMART HOME",
    location: "SINGAPORE",
    brands: "AURA Integrated Systems",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7iOL9gsMs64RSk-LmW1bfPIE-cdarjxsMKPcPhfw-m5TAsPm8c-rheN88vR7HM4h7FxD0NtBGOt-uS5Io7FuDspeUpeMYDxN_Hu49DfgllCZ6sHBacR_ZCAregZPlDVEMyKd0zjaRTFYzJRrvrSJ2I_8JHLer3ubpxVMHsss4MqCo2IlmTt4CAsH5F6wJX3HwrI7jVUeDqQkhxhDJzMqSiFGk_SvvvY5HEaMK5Ai2a48SHmwBRmriitlstzflEecb0jQZNZLuNhWQ",
    description: "Cutting-edge automation including integrated mirrors, motion detection taps, and smart flushing systems.",
    productIds: ["toto-neorest", "accessories-backlit-mirror", "cera-wall-basin"]
  },
  {
    id: "iron-ivory-loft",
    title: "Iron & Ivory Loft",
    category: "LOFT",
    location: "NEW YORK",
    brands: "Gaggenau & Dornbracht",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTxaNmXMgSy7ZECls2g4Lbrod1zknsslNfyxoTpN8VN5qsi6p7x4ZfL2fjmOiZQuaQLolFfeLDB2vjmpQ9BYgj1WESvlc440TyKF1qnoeRs83tQkZcTqdmU5xs_unCcjRHEORkqoKM9s7sfdfoSXUTtilSj0CQ7MtyDiz5US6zx9yXTiZR5fDFtO77FawEMZMJlDHO8kwCDY1Fcb01usJTJvM4H4d9I_vXNJacoSK03NsZzZZxNaAFv2R45LTI0HRVsLEpZRq9iQTq",
    description: "Classic Soho industrial loft utilizing raw iron pillars and pristine white porcelain finishes.",
    productIds: ["jaquar-elara", "cera-wall-basin", "accessories-towel-rail"]
  }
];
