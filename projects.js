function artwork(slug,name,width,height,description){
 const path='assets/artwork/'+slug;
 const icon=path+'-preview.webp',iconSmall=path+'-small.webp';
 return {
  id:'art-'+slug,name,category:'Artwork',artDescription:description,description:'Artwork',tagline:'Artwork by Leo Lune',detail:'',
  icon,bg:'#eceae5',url:null,width,height,iconSmall,iconWidth:800,
  media:[{src:path+'.webp',preview:icon,caption:name,alt:name+'. '+description,width,height,previewWidth:800,small:iconSmall}]
 };
}

const projects = [
  {
    "id": "brandbun",
    "name": "Brandbun",
    "category": "Branding",
    "description": "Branding & Identity",
    "tagline": "Quick access to your brand assets and information, without anything getting in the way.",
    "detail": "",
    "icon": "assets/branding/brandbun/11-preview.webp",
    "bg": "#19191d",
    "width": 1920,
    "height": 1080,
    "media": [
      {
        "src": "assets/branding/brandbun/01.webp",
        "caption": "Visual reveal",
        "alt": "The white bun mark and lowercase Brandbun wordmark on an ink background, with the line A little home for everything your brand is.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/01-small.webp"
      },
      {
        "src": "assets/branding/brandbun/02.webp",
        "caption": "Good brands deserve a home",
        "alt": "The Brandbun mark alongside an introduction to the tool for creating, collecting and sharing brand guides.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/02-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/02-small.webp"
      },
      {
        "src": "assets/branding/brandbun/03.webp",
        "caption": "A little ink. A lot of character.",
        "alt": "Three treatments of the bun mark show its soft shape, two cuts and simple silhouette.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/03-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/03-small.webp"
      },
      {
        "src": "assets/branding/brandbun/04.webp",
        "caption": "Logo mark",
        "alt": "The two-cut bun silhouette in ink on a warm paper background.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/04-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/04-small.webp"
      },
      {
        "src": "assets/branding/brandbun/05.webp",
        "caption": "Horizontal lockup",
        "alt": "The bun mark sits to the left of the lowercase Brandbun wordmark.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/05-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/05-small.webp"
      },
      {
        "src": "assets/branding/brandbun/06.webp",
        "caption": "Stacked and mark-only versions",
        "alt": "A white stacked Brandbun lockup on ink beside the ink bun mark on white.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/06-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/06-small.webp"
      },
      {
        "src": "assets/branding/brandbun/07.webp",
        "caption": "Clear space and scale",
        "alt": "The bun mark with a clear-space guide and three examples of its size on screen.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/07-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/07-small.webp"
      },
      {
        "src": "assets/branding/brandbun/08.webp",
        "caption": "Monochrome palette",
        "alt": "Five Brandbun colour swatches labelled Ink, Paper, White, Stone and Grey.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/08-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/08-small.webp"
      },
      {
        "src": "assets/branding/brandbun/09.webp",
        "caption": "Typography",
        "alt": "A type specimen showing bold display text, semibold headings and three body weights.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/09-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/09-small.webp"
      },
      {
        "src": "assets/branding/brandbun/10.webp",
        "caption": "Wordmark",
        "alt": "The lowercase Brandbun wordmark repeated in three tones on an ink background.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/10-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/10-small.webp"
      },
      {
        "src": "assets/branding/brandbun/11.webp",
        "caption": "Brand sign-off",
        "alt": "The stacked white Brandbun mark and wordmark on an ink background.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/brandbun/11-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/11-small.webp"
      },
      {
        "src": "assets/branding/brandbun/12.webp",
        "caption": "Logo close-up",
        "alt": "An angled, grain-textured close-up of the Brandbun symbol and wordmark on screen.",
        "width": 2160,
        "height": 2880,
        "kind": "website",
        "preview": "assets/branding/brandbun/12-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/12-small.webp"
      },
      {
        "src": "assets/branding/brandbun/13.webp",
        "caption": "Brand essentials",
        "alt": "Brandbun’s own guide with navigation for Overview, Logos, Colours, Typography, Assets and Links.",
        "width": 1080,
        "height": 1440,
        "kind": "website",
        "preview": "assets/branding/brandbun/13-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/13-small.webp"
      },
      {
        "src": "assets/branding/brandbun/14.webp",
        "caption": "The brand book",
        "alt": "The Brandbun brand book cover and introduction, with links to logos, colours, type and assets.",
        "width": 2160,
        "height": 2880,
        "kind": "website",
        "preview": "assets/branding/brandbun/14-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/14-small.webp"
      },
      {
        "src": "assets/branding/brandbun/15.webp",
        "caption": "Primary logo inspector",
        "alt": "The primary logo open beside background choices and download and copy controls.",
        "width": 1080,
        "height": 1440,
        "kind": "website",
        "preview": "assets/branding/brandbun/15-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/15-small.webp"
      },
      {
        "src": "assets/branding/brandbun/16.webp",
        "caption": "Colours",
        "alt": "The Brandbun Colours page showing Ink and Paper swatches with their colour values.",
        "width": 1080,
        "height": 1440,
        "kind": "website",
        "preview": "assets/branding/brandbun/16-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/16-small.webp"
      },
      {
        "src": "assets/branding/brandbun/17.webp",
        "caption": "Logo library",
        "alt": "The Logos page with a search field, the primary lockup and other logo variants.",
        "width": 2160,
        "height": 2880,
        "kind": "website",
        "preview": "assets/branding/brandbun/17-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/brandbun/17-small.webp"
      }
    ],
    "animationId": "film-9vWir4YbbJ8",
    "url": "https://brandbun.ink/",
    "role": "Brand identity, product design and development.",
    "iconSmall": "assets/branding/brandbun/11-small.webp",
    "iconWidth": 800
  },
  {
    "id": "calpernia",
    "name": "Calpernia Planters",
    "category": "Branding",
    "description": "Brand Refresh & Graphics",
    "tagline": "A refreshed identity for an affordable hemp and CBD lifestyle shop.",
    "detail": "",
    "icon": "assets/branding/calpernia/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/calpernia/identity-01.webp",
        "caption": "Soft rebrand and graphics",
        "alt": "Green leaf emblem above the stacked Calpernia Planters name on a white field framed in green.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/calpernia/identity-01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/calpernia/identity-01-small.webp"
      },
      {
        "src": "assets/branding/calpernia/identity-02.webp",
        "caption": "Logo comparison",
        "alt": "The original black circular logo beside the simplified green leaf and two-line wordmark.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/calpernia/identity-02-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/calpernia/identity-02-small.webp"
      },
      {
        "src": "assets/branding/calpernia/identity-03.webp",
        "caption": "Colour palette",
        "alt": "Three colour swatches labelled Harvest Green (#009B4D), Linen White (#F7FFFB) and Hemp Root (#0B1F17).",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/calpernia/identity-03-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/calpernia/identity-03-small.webp"
      },
      {
        "src": "assets/branding/calpernia/identity-04.webp",
        "caption": "Logo sticker",
        "alt": "A white-edged Calpernia Planters sticker centred across a split background of bright and dark green.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/calpernia/identity-04-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/calpernia/identity-04-small.webp"
      },
      {
        "src": "assets/branding/calpernia/identity-06.webp",
        "caption": "Photography and graphics",
        "alt": "A close-up of hemp leaves beside the logo sticker on a torn paper edge.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/calpernia/identity-06-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/calpernia/identity-06-small.webp"
      },
      {
        "src": "assets/branding/calpernia/identity-07.webp",
        "caption": "Product graphic",
        "alt": "A white product panel with green rules and a price strip beside rows of black disposable vapes.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/calpernia/identity-07-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/calpernia/identity-07-small.webp"
      },
      {
        "src": "assets/branding/calpernia/identity-08.webp",
        "caption": "In-store display",
        "alt": "A television showing a product information panel alongside three green and white packs of hemp cigarettes.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/calpernia/identity-08-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/calpernia/identity-08-small.webp"
      }
    ],
    "url": null,
    "role": "Brand refresh, logo, colour palette and graphics.",
    "iconSmall": "assets/branding/calpernia/01-small.webp",
    "iconWidth": 800,
    "width": 1400,
    "height": 1096
  },
  {
    "id": "remedy",
    "name": "Remedy",
    "category": "Branding",
    "description": "Branding & Identity",
    "tagline": "A hemp and CBD lifestyle brand centred on calm and balance.",
    "detail": "",
    "icon": "assets/branding/remedy/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/remedy/01.webp",
        "caption": "Remedy",
        "alt": "Remedy — Branding & Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/remedy/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/remedy/01-small.webp"
      }
    ],
    "url": null,
    "role": "Brand identity, packaging and labels.",
    "iconSmall": "assets/branding/remedy/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "flowstone",
    "matchRowHeights": true,
    "name": "Flowstone",
    "category": "Branding",
    "description": "Branding & Identity",
    "tagline": "Brand identity and packaging for a modern apothecary and treatment studio.",
    "detail": "",
    "icon": "assets/branding/flowstone/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/flowstone/identity-01.webp",
        "caption": "Flowstone logo",
        "alt": "A cream spiral above the thin lowercase Flowstone wordmark on a dark blue background.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/flowstone/identity-01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-01-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-02.webp",
        "caption": "Branding presentation",
        "alt": "Leo Lune × Flowstone. A modern apothecary and treatment studio drawing on traditional practices.",
        "width": 1920,
        "height": 1214,
        "preview": "assets/branding/flowstone/identity-02-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-02-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-03.webp",
        "caption": "Purpose, mission and vision",
        "alt": "Three statements about daily care, therapeutic blends and combining ancient wisdom with contemporary treatments.",
        "width": 1920,
        "height": 1307,
        "preview": "assets/branding/flowstone/identity-03-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-03-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-04.webp",
        "caption": "Main colours",
        "alt": "Four pebble-shaped swatches labelled Raisin Stone, White Sand, Grounded Grey and Spacial Cream.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/flowstone/identity-04-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-04-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-05.webp",
        "caption": "Inspiration",
        "alt": "“Let the beauty of what you love be what you do” set over a grey heart.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/flowstone/identity-05-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-05-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-06.webp",
        "caption": "Supporting colours",
        "alt": "Sage Green for Balance, Soft Thistle for Peace, Gracie Blue for Rest and Sunny Leo for Ease.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/flowstone/identity-06-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-06-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-07.webp",
        "caption": "Typography",
        "alt": "Helvetica Neue and Fixel Text shown in weights from thin to medium, with bold crossed out.",
        "width": 1920,
        "height": 1753,
        "preview": "assets/branding/flowstone/identity-07-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-07-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-08.webp",
        "caption": "Spiral mark",
        "alt": "The cream spiral sits inside a dark, irregular stone shape.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/flowstone/identity-08-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-08-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-09.webp",
        "caption": "Brand personality",
        "alt": "“Ancient Wisdom, Modern Care” above four balanced stones, illustrating a wise, caring and intuitive personality.",
        "width": 1920,
        "height": 1608,
        "preview": "assets/branding/flowstone/identity-09-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-09-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-10.webp",
        "caption": "Graphic elements",
        "alt": "Rounded organic shapes and curved page dividers in cream on dark blue.",
        "width": 1920,
        "height": 2238,
        "preview": "assets/branding/flowstone/identity-10-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-10-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-11.webp",
        "caption": "Textures",
        "alt": "Dark and light samples of speckled stone and parchment textures.",
        "width": 1920,
        "height": 2065,
        "preview": "assets/branding/flowstone/identity-11-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-11-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-12.webp",
        "caption": "Audience",
        "alt": "Four audiences for Flowstone’s blends and rituals. Wellness seekers, working professionals, holistic thinkers and curious explorers.",
        "width": 1920,
        "height": 2057,
        "preview": "assets/branding/flowstone/identity-12-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-12-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-13.webp",
        "caption": "Brand positioning",
        "alt": "A statement about thoughtful self-care appears over a dark heart on slate grey.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/flowstone/identity-13-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-13-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-14.webp",
        "caption": "Tone of voice",
        "alt": "Clear, warm and reassuring language alongside examples of jargon, clinical language and sales pressure to avoid.",
        "width": 1920,
        "height": 1311,
        "preview": "assets/branding/flowstone/identity-14-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-14-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-15.webp",
        "caption": "Earth and Ritual moodboard",
        "alt": "Six photographs of leaf shadows, a shell at the shoreline, bedding, ceramics, notebooks and a bicycle in soft light.",
        "width": 1920,
        "height": 2682,
        "preview": "assets/branding/flowstone/identity-15-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-15-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-16.webp",
        "caption": "Social media",
        "alt": "Flowstone profile mockup with the spiral avatar and illustrated highlights for rituals, blends and tips.",
        "width": 1920,
        "height": 1273,
        "preview": "assets/branding/flowstone/identity-16-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-16-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-17.webp",
        "caption": "Landing page mockup",
        "alt": "A website concept pairs “Modern Wellness, Rooted in Wisdom” with hands holding a dropper and bottle.",
        "width": 1920,
        "height": 1410,
        "preview": "assets/branding/flowstone/identity-17-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-17-small.webp"
      },
      {
        "src": "assets/branding/flowstone/identity-18.webp",
        "caption": "Closing slide",
        "alt": "“Thank you for your time” in cream on dark blue.",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/flowstone/identity-18-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/identity-18-small.webp"
      }
    ],
    "url": null,
    "role": "Brand identity and packaging.",
    "iconSmall": "assets/branding/flowstone/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "bluebuff",
    "name": "BlueBuff",
    "category": "Branding",
    "description": "Identity System",
    "tagline": "A brand concept for an esports tracking platform.",
    "detail": "",
    "icon": "assets/branding/bluebuff/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/bluebuff/01.webp",
        "caption": "BlueBuff",
        "alt": "BlueBuff — Identity System",
        "width": 3840,
        "height": 2160,
        "preview": "assets/branding/bluebuff/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/bluebuff/01-small.webp"
      }
    ],
    "url": null,
    "role": "Logo, brand voice and mascot design.",
    "iconSmall": "assets/branding/bluebuff/01-small.webp",
    "iconWidth": 800,
    "width": 3840,
    "height": 2160
  },
  {
    "id": "designguy",
    "name": "DesignGuy",
    "category": "Branding",
    "description": "Personal Branding",
    "tagline": "A personal brand for freelance design work.",
    "detail": "",
    "icon": "assets/branding/designguy/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/designguy/01.webp",
        "caption": "DesignGuy",
        "alt": "DesignGuy — Personal Branding",
        "width": 3840,
        "height": 2160,
        "preview": "assets/branding/designguy/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/designguy/01-small.webp"
      }
    ],
    "url": null,
    "role": "Logo, website design and brand graphics.",
    "iconSmall": "assets/branding/designguy/01-small.webp",
    "iconWidth": 800,
    "width": 3840,
    "height": 2160
  },
  {
    "id": "3flow",
    "name": "3Flow",
    "category": "Branding",
    "description": "Visual Identity",
    "tagline": "A two-person creative agency that offered branding, websites and video editing by subscription.",
    "detail": "",
    "icon": "assets/branding/3flow/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/3flow/01.webp",
        "caption": "3Flow",
        "alt": "3Flow — Visual Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/3flow/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/3flow/01-small.webp"
      }
    ],
    "url": null,
    "role": "Agency identity, client websites and video editing.",
    "iconSmall": "assets/branding/3flow/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "phonepaper",
    "hidden": true,
    "name": "Phonepaper",
    "category": "Branding",
    "description": "Brand Identity",
    "tagline": "Brand Identity",
    "detail": "",
    "icon": "assets/branding/phonepaper/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/phonepaper/01.webp",
        "caption": "Phonepaper",
        "alt": "Phonepaper — Brand Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/phonepaper/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/phonepaper/01-small.webp"
      }
    ],
    "url": null,
    "iconSmall": "assets/branding/phonepaper/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "serenity-now",
    "name": "Serenity Now",
    "category": "Branding",
    "description": "Brand Identity",
    "tagline": "A YouTube music promotion channel with a relaxed, laid-back feel.",
    "detail": "",
    "icon": "assets/branding/serenity-now/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/serenity-now/01.webp",
        "caption": "Serenity Now",
        "alt": "Serenity Now — Brand Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/serenity-now/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/serenity-now/01-small.webp"
      }
    ],
    "url": null,
    "role": "Full brand identity.",
    "iconSmall": "assets/branding/serenity-now/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "mushlife",
    "name": "MushLife",
    "category": "Branding",
    "description": "Brand Identity",
    "tagline": "A mushroom brand selling grow kits and lion’s mane gummies.",
    "detail": "",
    "icon": "assets/branding/mushlife/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/mushlife/01.webp",
        "caption": "MushLife",
        "alt": "MushLife — Brand Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/mushlife/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/mushlife/01-small.webp"
      }
    ],
    "url": null,
    "role": "Logo, packaging and website design.",
    "iconSmall": "assets/branding/mushlife/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "lovemushsupplies",
    "name": "LoveMushSupplies",
    "category": "Branding",
    "description": "Branding & Packaging",
    "tagline": "Wholesale gourmet mushrooms for restaurants.",
    "detail": "",
    "icon": "assets/branding/lovemushsupplies/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/lovemushsupplies/01.webp",
        "caption": "LoveMushSupplies",
        "alt": "LoveMushSupplies — Branding & Packaging",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/lovemushsupplies/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/lovemushsupplies/01-small.webp"
      }
    ],
    "url": null,
    "role": "Brand identity, packaging and website design.",
    "iconSmall": "assets/branding/lovemushsupplies/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "coverbat",
    "hidden": true,
    "name": "Coverbat",
    "category": "Branding",
    "description": "Brand Identity",
    "tagline": "Brand Identity",
    "detail": "",
    "icon": "assets/branding/coverbat/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/coverbat/01.webp",
        "caption": "Coverbat",
        "alt": "Coverbat — Brand Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/coverbat/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/coverbat/01-small.webp"
      }
    ],
    "url": null,
    "iconSmall": "assets/branding/coverbat/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "posterhub",
    "hidden": true,
    "name": "PosterHub",
    "category": "Branding",
    "description": "Brand Identity",
    "tagline": "Brand Identity",
    "detail": "",
    "icon": "assets/branding/posterhub/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/posterhub/01.webp",
        "caption": "PosterHub",
        "alt": "PosterHub — Brand Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/posterhub/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/posterhub/01-small.webp"
      }
    ],
    "url": null,
    "iconSmall": "assets/branding/posterhub/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "silken",
    "hidden": true,
    "name": "Silken",
    "category": "Branding",
    "description": "Brand Identity",
    "tagline": "Brand Identity",
    "detail": "",
    "icon": "assets/branding/silken/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/silken/01.webp",
        "caption": "Silken",
        "alt": "Silken — Brand Identity",
        "width": 3840,
        "height": 2160,
        "preview": "assets/branding/silken/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/silken/01-small.webp"
      }
    ],
    "url": null,
    "iconSmall": "assets/branding/silken/01-small.webp",
    "iconWidth": 800,
    "width": 3840,
    "height": 2160
  },
  {
    "id": "scanwave",
    "hidden": true,
    "name": "Scanwave",
    "category": "Branding",
    "description": "Artist Branding",
    "tagline": "Artist Branding",
    "detail": "",
    "icon": "assets/branding/scanwave/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/scanwave/01.webp",
        "caption": "Scanwave",
        "alt": "Scanwave — Artist Branding",
        "width": 3840,
        "height": 2160,
        "preview": "assets/branding/scanwave/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/scanwave/01-small.webp"
      }
    ],
    "url": null,
    "iconSmall": "assets/branding/scanwave/01-small.webp",
    "iconWidth": 800,
    "width": 3840,
    "height": 2160
  },
  {
    "id": "itpd-movies",
    "name": "ITPD Movies",
    "category": "Branding",
    "description": "Classic cinema and full-length vintage films.",
    "tagline": "A YouTube channel sharing classic cinema and vintage films.",
    "detail": "",
    "icon": "assets/branding/itpd-movies/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/itpd-movies/01.webp",
        "caption": "ITPD Movies",
        "alt": "ITPD Movies — Brand Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/itpd-movies/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/itpd-movies/01-small.webp"
      }
    ],
    "url": null,
    "role": "Full brand identity.",
    "iconSmall": "assets/branding/itpd-movies/01-small.webp",
    "iconWidth": 800,
    "width": 1920,
    "height": 1080
  },
  {
    "id": "web-poston",
    "name": "Poston",
    "category": "Web",
    "description": "Social planner",
    "tagline": "A Mac workspace for planning posts, managing channels and following what connects.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://leolunelove.github.io/poston/",
    "media": [
      {
        "src": "assets/web/poston.webp",
        "caption": "Poston website",
        "alt": "Poston — social planner website.",
        "width": 1265,
        "height": 712
      }
    ]
  },
  {
    "id": "web-pasteboard",
    "name": "Pasteboard",
    "category": "Web",
    "description": "Visual workspace",
    "tagline": "An infinite worktable for images, notes, colours and ideas on your Mac.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://leolunelove.github.io/pasteboard/",
    "media": [
      {
        "src": "assets/web/pasteboard.webp",
        "caption": "Pasteboard website",
        "alt": "Pasteboard — visual workspace website.",
        "width": 1265,
        "height": 712
      }
    ]
  },
  {
    "id": "web-rockside",
    "name": "Rockside",
    "category": "Web",
    "description": "Talent agency",
    "tagline": "A home for models, actors and creators in Gibraltar, with opportunities beyond the Rock.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://rockside.world/",
    "media": [
      {
        "src": "assets/web/rockside.webp",
        "caption": "Rockside website",
        "alt": "Rockside — talent agency website.",
        "width": 1265,
        "height": 712
      }
    ]
  },
  {
    "id": "web-brandbun",
    "name": "Brandbun",
    "category": "Web",
    "description": "Brand guides",
    "tagline": "Logos, colours, typography and files, together in one simple brand guide.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://brandbun.ink/",
    "media": [
      {
        "src": "assets/web/brandbun.webp",
        "caption": "Brandbun website",
        "alt": "Brandbun — brand guides website.",
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "id": "web-monkey4media",
    "name": "Monkey4Media",
    "category": "Web",
    "description": "Film showcase",
    "tagline": "An independent home for original films and the people behind them.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://www.monkey4media.com/",
    "media": [
      {
        "src": "assets/web/monkey4media.webp",
        "caption": "Monkey4Media website",
        "alt": "Monkey4Media — film showcase website.",
        "width": 1265,
        "height": 712
      }
    ]
  },
  {
    "id": "web-rewindtv",
    "name": "RewindTV",
    "category": "Web",
    "description": "Online television",
    "tagline": "Drop into live channels, rediscover old favourites and find something good to watch.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://tv.leolune.fun/",
    "media": [
      {
        "src": "assets/web/rewindtv.webp",
        "caption": "RewindTV website",
        "alt": "RewindTV — online television website.",
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "id": "web-fallingblocks",
    "name": "FallingBlocks",
    "category": "Web",
    "description": "Block puzzle",
    "tagline": "Stack blocks and clear lines in endless play or a 40-line sprint.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://fallingblocks.vip/",
    "media": [
      {
        "src": "assets/web/fallingblocks.webp",
        "caption": "FallingBlocks website",
        "alt": "FallingBlocks — block puzzle website.",
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "id": "web-steamachieve",
    "name": "SteamAchieve",
    "category": "Web",
    "description": "Achievement tracker",
    "tagline": "Keep track of your Steam library, achievements and your next 100%.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://steam.leolune.fun/",
    "media": [
      {
        "src": "assets/web/steamachieve.webp",
        "caption": "SteamAchieve website",
        "alt": "SteamAchieve — achievement tracker website.",
        "width": 1265,
        "height": 712
      }
    ]
  },
  {
    "id": "web-littleboard",
    "name": "Littleboard",
    "category": "Web",
    "description": "Shared task board",
    "tagline": "A calm place for what’s next, on your own or shared with someone.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://littleboard.cc/",
    "media": [
      {
        "src": "assets/web/littleboard.webp",
        "caption": "Littleboard website",
        "alt": "Littleboard — shared task board website.",
        "width": 1265,
        "height": 677
      }
    ]
  },
  {
    "id": "web-pocketcompress",
    "name": "PocketCompress",
    "category": "Web",
    "description": "Image tool",
    "tagline": "Compress PNGs or convert images, with all processing kept in your browser.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://pocketcompress.leolune.fun/",
    "media": [
      {
        "src": "assets/web/pocketcompress.webp",
        "caption": "PocketCompress website",
        "alt": "PocketCompress — image tool website.",
        "width": 1280,
        "height": 720
      }
    ]
  },
  {
    "id": "web-tether",
    "name": "Tether",
    "category": "Web",
    "description": "Voice space",
    "tagline": "One shared voice space for two people. Listen, reply and pass it across.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://leolunelove.github.io/Tether/",
    "media": [
      {
        "src": "assets/web/tether.webp",
        "caption": "Tether interface",
        "alt": "Tether welcome screen with options to start a space, join an invitation or try a sample.",
        "width": 1200,
        "height": 1600
      }
    ]
  },
  {
    "id": "web-memos",
    "name": "Memos",
    "category": "Web",
    "description": "Voice recorder",
    "tagline": "A little recorder for thoughts, melodies and reminders, saved in your browser.",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://leolunelove.github.io/memos/",
    "media": [
      {
        "src": "assets/web/memos.webp",
        "caption": "Memos website",
        "alt": "Memos — voice recorder website.",
        "width": 1265,
        "height": 712
      }
    ]
  },
  {
    "id": "web-gibjack",
    "name": "Gibjack",
    "category": "Web",
    "description": "Web game",
    "tagline": "Web game",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://gibjack.com/",
    "media": []
  },
  {
    "id": "web-gibjump",
    "name": "Gibjump",
    "category": "Web",
    "description": "Web game",
    "tagline": "Web game",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://gibjump.com/",
    "media": []
  },
  {
    "id": "web-gibraltar-cx",
    "name": "Gibraltar.cx",
    "category": "Web",
    "description": "Web platform",
    "tagline": "Web platform",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://gibraltar.cx/",
    "media": []
  },
  {
    "id": "web-typefast",
    "hidden": true,
    "name": "Typefast",
    "category": "Web",
    "description": "Web app",
    "tagline": "Web app",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://typefast.xyz/",
    "media": []
  },
  {
    "id": "web-systema-brighton",
    "name": "Systema Brighton",
    "category": "Web",
    "description": "Figma design · Concept",
    "tagline": "Figma design · Concept",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": null,
    "media": []
  },
  {
    "id": "web-ellul-cruz",
    "hidden": true,
    "name": "Ellul & Cruz",
    "category": "Web",
    "description": "Figma + Webflow",
    "tagline": "Figma + Webflow",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://ellulcruz.com/",
    "media": []
  },
  {
    "id": "web-mechanic-n-spray",
    "name": "Mechanic ’n’ Spray",
    "category": "Web",
    "description": "Figma + Webflow · Concept",
    "tagline": "Figma + Webflow · Concept",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": null,
    "media": []
  },
  {
    "id": "web-mushlife",
    "name": "MushLife",
    "category": "Web",
    "description": "Shopify",
    "tagline": "Shopify",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://mushlife.co.uk/",
    "media": []
  },
  {
    "id": "web-silken-quest",
    "hidden": true,
    "name": "Silken.quest",
    "category": "Web",
    "description": "Artist website",
    "tagline": "Artist website",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://silken.quest/",
    "media": []
  },
  {
    "id": "web-pereira-consulting",
    "hidden": true,
    "name": "Pereira Consulting",
    "category": "Web",
    "description": "Figma + Webflow",
    "tagline": "Figma + Webflow",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://pereira.consulting/",
    "media": []
  },
  {
    "id": "web-acquarius",
    "hidden": true,
    "name": "Acquarius",
    "category": "Web",
    "description": "Figma + Webflow",
    "tagline": "Figma + Webflow",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://acquarius.gi/",
    "media": []
  },
  {
    "id": "web-damex",
    "hidden": true,
    "name": "Damex",
    "category": "Web",
    "description": "Figma design · Concept",
    "tagline": "Figma design · Concept",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": null,
    "media": []
  },
  {
    "id": "web-kensh-agency",
    "hidden": true,
    "name": "Kenshō Agency",
    "category": "Web",
    "description": "Figma + Webflow",
    "tagline": "Figma + Webflow",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://kensho.agency/",
    "media": []
  },
  {
    "id": "web-clotilde-briquet",
    "hidden": true,
    "name": "Clotilde Briquet",
    "category": "Web",
    "description": "Figma + Webflow",
    "tagline": "Figma + Webflow",
    "detail": "",
    "symbol": "↗",
    "bg": "#e8e7e2",
    "url": "https://clotildebriquet.com/",
    "media": []
  },
  artwork("you-dont-drag-anyone-else-with-you","You Don't Drag Anyone Else With You",1080,1440,"A face rests against a glowing green television beneath the words “Why Stop?”"),
  artwork("start-again","Start Again",1080,1440,"Red lettering stretches out from a yellow centre in repeating waves."),
  artwork("would-you-want-it","Would You Want It?",1080,1440,"Two people face each other across a small screen under dripping black type on coral."),
  artwork("sk8r","SK8R",1080,1440,"A skater leaps over a flipping board against a turquoise sky and white type."),
  artwork("dark-triad","Dark Triad",1080,1440,"A fine chain crosses blue lips above fractured turquoise lettering."),
  artwork("borderlands-3-moze","Borderlands 3 Moze",1080,1440,"Moze blows a purple bubble beside a white Vault symbol on a grainy red field."),
  artwork("healthy-people","Healthy People",1080,1440,"Grey script fills the bottom of a hazy red and grey print."),
  artwork("bite-of-distress","Bite Of Distress",1080,1440,"Distorted black letters appear inside a mouth framed by glowing gold teeth."),
  artwork("so-soon","So Soon",1086,1448,"Black handwriting repeats across a red sky and a golden sun reflected in water."),
  artwork("made-home","Made Home",1080,1440,"Rough strips of grey and cream tape form two rows of letters on black."),
  artwork("wow-ethan","Great Moves. Keep It Up.",1080,1440,"Black and pink beanies float above two pairs of sunglasses."),
  artwork("moody","Moody",1080,1440,"A strip of eyes seen through droplets cuts diagonally across a monochrome print."),
  artwork("i-hope-this-email-finds-you-well","I Hope This Email Finds You Well",1080,1440,"White serif letters ripple over a grainy orange, blue and black collage."),
  artwork("scary-nights","Scary Nights",1080,1440,"White type and a thin curving line cross folds of gold fabric with black spots."),
  artwork("as-written","As Written",1080,1440,"A pair of sneakers hangs over a sunlit wall beneath tree branches."),
  artwork("im-half-crazy","I’m Half Crazy",1080,1440,"Oversized orange and black letters break apart across a street collage."),
  artwork("i-want-to-beat-somebody-up","I Want To Beat Somebody Up",1080,1440,"Chunky lettering with burnt edges fills a coral poster above “Like a bully”."),
  artwork("xtcy","XTCY",1080,1440,"A crouching figure in fluorescent red and turquoise sits behind translucent lettering."),
  artwork("slide-might","Slide Might",1080,1440,"A blurred purple profile streaks across an orange background."),
  artwork("for-the-hoodie","For The Hoodie",1080,1440,"A broken red lipstick lies beside a handwritten message on textured paper."),
  artwork("cry-for-you","Cry For You",1080,1440,"Pale letters dissolve into a field of red framed by black brushstrokes."),
  artwork("why","Why",1080,1440,"A yellow figure raises both arms behind blurred black handwriting on orange."),
  artwork("high-and-lows","High And Lows",1080,1440,"Large slanted cream letters run off the edges of a distressed red print."),
  artwork("selfie","Selfie",1080,1440,"A distorted portrait is split into red, green and blue sections inside a cream border."),
  artwork("who-made-you-king","Who Made You King",1080,1440,"A sword stands in a rock below a cross of illuminated words on black."),
  artwork("famous","Famous",1080,1440,"Glowing yellow letters run vertically through green scan lines."),
  artwork("smoking-crack-is-bad","Smoking Crack Is Bad",1080,1440,"Dark brush lettering on a peach halftone print reads “I think smoking crack is bad!”"),
  artwork("sensory","Sensory",1080,1440,"Tall yellow letters interrupt a grainy blue image of overlapping hands."),
  artwork("fingertips-1","Fingertips",1080,1440,"Blue and pink halftone hands reach around wavy type and the words “like no other”."),
  artwork("blue-sky-drifting-by","Blue Sky Drifting By",1080,1440,"A bird perches by a railing above a deep blue sea."),
  artwork("oddly-specific","Oddly Specific",1080,1440,"Blue handwriting sits between mirrored ink splashes on pale blue."),
  artwork("hothat","Hot Hat",1080,1440,"A pink hat floats over a tilted head in front of a yellow circle and bold green lettering."),
  artwork("fear","Fear",1080,1350,"A single eye emerges from deep magenta shadows."),
  artwork("exactly-as-expected","Exactly As Expected",1080,1350,"Tall cacti rise from green hills beneath review stars on a yellow sky."),
  artwork("she-want-that-iron-man","She Want That Iron Man",1080,1350,"Iron Man’s armour glows orange around a bright circular chest light."),
  artwork("spiderman","Spiderman",1080,1350,"Spider-Man crouches against a large white spider emblem on red."),
  artwork("runaway","Runaway",1080,1350,"A figure stands in front of tall cream lettering in a dim interior."),
  artwork("stylish","Stylish",1080,1350,"A figure in sunglasses poses against vivid pink and blue shapes."),
  artwork("need-a-hand","Need A Hand",1080,1350,"Two bent legs frame a dangling hand above the words “Just use a head.”"),
  artwork("dead-air","Dead Air",1080,1350,"Four dark silhouettes stand against a red sky below the Left 4 Dead logo."),
  artwork("one-thousand","One Thousand",1080,1350,"Pink handwritten words glow above a reclining silhouette."),
  artwork("i-don-t-want-you","I Don't Want You",4096,4096,"Two raised middle fingers frame a short handwritten message."),
  artwork("vision","Vision",1080,1350,"A narrow visor glows beside an angular patch of yellow on black."),
  artwork("ghost","Ghost",900,900,"Eyes peer through a black face covering framed by bright, backlit hair."),
  artwork("despite-everything","Despite Everything",1080,1350,"A figure holds up a circular mirror reflecting the sky."),
  artwork("out-of-this-world","Out Of This World",1080,1350,"A red hot-air balloon flares against cream above angular lettering."),
  artwork("red-lips","Red Lips",1080,1350,"A dimly lit portrait appears beside a blurred reflection and red script."),
  artwork("bully-live","Bully Live",1080,1350,"A bright white spotlight spills over the words “Welcome to Bully”."),
  artwork("can-i-kick-it","Can I Kick It?",1080,1350,"Two raised legs in dark shoes stretch into a cream background."),
  artwork("partner-clean","Partner Clean",1080,1350,"Hands tie a white trainer against blue steps beneath a cream border."),
  artwork("till-3am","Till 3am",1080,1350,"Green smoke curls above two figures in deep shadow."),
  artwork("can-you-say-the-same","Can You Say The Same",1080,1350,"Black lettering fills a pink inkblot against dark purple."),
  artwork("we-don-t-trust-you","We Don't Trust You",1080,1350,"A white plume of smoke rises from a face on a vivid red field."),
  artwork("kylo-ren-stand","Kylo Ren Stand",1080,1350,"Kylo Ren holds his helmet at his side against angular red and white shapes."),
  artwork("we-go-next","We Go Next",1080,1350,"A seated figure appears in front of oversized white type on orange."),
  artwork("euphoric","Euphoric",1080,1350,"A thin band of rainbow light cuts through a dark field."),
  artwork("all-day","All Day",1080,1350,"A crowd of dark silhouettes is outlined in white below distorted lettering."),
  artwork("marty-supreme-ii","Marty Supreme II",1080,1350,"A group portrait overlaps tall orange lettering on cream."),
  artwork("crystal","Crystal",900,900,"A small luminous sphere floats in a star field."),
  artwork("quick-break","Quick Break",1080,1350,"A white line drawing shows a person smoking on dark blue."),
  artwork("frog","Frog",1080,1350,"A green frog looks out from under oversized green lettering."),
  artwork("the-coldest-story","The Coldest Story",1080,1350,"A dark pitched roof rises above sloping bands of snow under icy blue lettering."),
  artwork("snoopy-sunday","Snoopy Sunday",1080,1350,"Snoopy peeks out below “You’re doing great” on a pink checkerboard."),
  artwork("playable","Playable",1080,1350,"A face in large glasses glows neon green against black."),
  artwork("loving-you-is-easy","Loving You Is Easy",1080,1350,"White serif words sit over rounded purple and magenta lettering."),
  artwork("sunken","Sunken",1080,1350,"Repeated outlines trace a falling figure above the words “Sunken Place”."),
  artwork("marty-supreme","Marty Supreme",1080,1350,"An orange and white portrait sits below two stars and large block type."),
  artwork("just-you","Just You",1080,1350,"A figure stands in a pink doorway above glowing script."),
  artwork("the-comfort-of-nothing","The Comfort of Nothing",1080,1350,"Violet light falls on a face as a hand holds a lighter near a cigarette."),
  artwork("stress","Stress",1080,1350,"A dark profile holds a cigarette in front of cream and pink geometric shapes."),
  artwork("meet-your-match","Meet Your Match",1080,1350,"Glossy red lips hold a match above bold white and red type."),
  artwork("maul","Maul",1080,1350,"Red and black portraits of Maul flank a glowing diagonal beam."),
  artwork("do-something-imperfectly-or-do-nothing-flawlessly","Do Something Imperfectly Or Do Nothing Flawlessly",1080,1350,"Stacked white lettering crosses a glossy black shape with a single drop below it."),
  artwork("punk-love","Punk Love",900,900,"A repeating grid of red hearts surrounds small outlined lettering."),
  artwork("interstellar","Interstellar",1080,1350,"A rocket rises in front of a red sun above billowing white smoke."),
  artwork("punisher","Punisher",1080,1350,"A stark black and white portrait of the Punisher fills a rectangular frame."),
  artwork("inside","Inside",1080,1350,"A dark-haired figure looks down in a green-lit interior."),
  artwork("pink-dress","Pink Dress",1080,1350,"A shadowed figure and a raised hand are picked out in pink."),
  artwork("6pm-on-monday","6pm On Monday",1080,1350,"A mountain rises into clouds below yellow lettering and gold script."),
  artwork("the-bat","The Bat",1080,1350,"A dark red portrait of Batman appears above a white bat emblem."),
  artwork("man-slips-on-banana","Man Slips On Banana",900,900,"A black silhouette falls backwards on a bright yellow panel."),
  artwork("weekend","Weekend",1080,1350,"Two figures lean together under jagged lettering in red, black and white."),
  artwork("porter-x-skrill","Porter x Skrill",1080,1350,"Two figures embrace on a blue-lit stage behind the words “World Between Worlds”."),
  artwork("themself","Themself",1080,1350,"A few small lines of type sit above a single large serif word on white."),
  artwork("xan","Xan",1080,1350,"A cropped face in bright pink sits below “0.25mg” and “alprazolam”."),
  artwork("prawn","Prawn",1080,1350,"A smiling red cartoon prawn in a cap sits above the words “Cause a World War?”"),
  artwork("should-smile","Should Smile",1080,1350,"A grainy black and cream close-up shows a broad smile."),
  artwork("white-lines","White Lines",1080,1350,"Fingers hold a red flower above a small white line chart."),
  artwork("long-way-ahead","Long Way Ahead",1080,1350,"Nested black and red rectangles bend inwards like a tunnel."),
  artwork("i-thought-of-you-and-made-a-playlist","I Thought Of You And Made A Playlist",1080,1350,"A cassette lies under a handwritten dedication on folded paper."),
  artwork("sleepyhead","Sleepyhead",1080,1350,"Fluffy white letters float above a breaking wave on blue."),
  artwork("forder","Forder",1080,1350,"A black and white close-up of a helmet sits above “First Order”."),
  artwork("fly-me-away","Fly Me Away",1080,1350,"White script crosses a soft-focus yellow flower against blue."),
  artwork("stay-happy","Stay Happy",1080,1350,"A hand-drawn smiley face sits between two lines of black type on yellow."),
  artwork("you-need-a-break","You Need A Break",1080,1350,"A hand offers a small mouse a snack beneath a tiny heart."),
  artwork("shawty","Shawty",1080,1350,"Two raised middle fingers sit between bold white words and script on black."),
  artwork("better-call-saul","Better Call Saul",1015,1350,"A suited silhouette stands against a yellow diagonal beneath a scales motif."),
  artwork("the-last-photograph","The Last Photograph",1080,1350,"A figure holds a camera in deep shadow beside elongated white lettering."),
  artwork("bleach","Bleach",1080,1350,"A yellow and navy portrait is layered with repeated type and binary digits."),
  {
    "id": "film-6M4x3Sq4g-w",
    "name": "Doctor Doom",
    "category": "Media",
    "description": "Hell Answers To Me",
    "tagline": "Doctor Doom | Hell Answers To Me | Avengers: Doomsday [4K]",
    "detail": "",
    "mediaType": "film",
    "videos": [
      {
        "title": "Doctor Doom | Hell Answers To Me | Avengers: Doomsday [4K]",
        "youtubeId": "6M4x3Sq4g-w",
        "duration": 50
      }
    ],
    "url": "https://www.youtube.com/watch?v=6M4x3Sq4g-w",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "film-ZseW1AJuUBE",
    "name": "Clint Eastwood",
    "category": "Media",
    "description": "Tribute",
    "tagline": "Clint Eastwood (1930 - 2026) 🕊️",
    "detail": "",
    "mediaType": "film",
    "videos": [
      {
        "title": "Clint Eastwood (1930 - 2026) 🕊️",
        "youtubeId": "ZseW1AJuUBE",
        "duration": 37
      }
    ],
    "url": "https://www.youtube.com/watch?v=ZseW1AJuUBE",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "film-qGpBQkOEbh8",
    "name": "Have you heard of Gibraltar?",
    "category": "Media",
    "description": "Short film",
    "tagline": "Have you heard of Gibraltar?",
    "detail": "",
    "mediaType": "film",
    "videos": [
      {
        "title": "Have you heard of Gibraltar?",
        "youtubeId": "qGpBQkOEbh8",
        "duration": 60
      }
    ],
    "url": "https://www.youtube.com/watch?v=qGpBQkOEbh8",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "film-O7T1Rf-2kI8",
    "name": "era.",
    "category": "Media",
    "description": "Logo reveal",
    "tagline": "era. | logo reveal",
    "detail": "",
    "mediaType": "film",
    "videos": [
      {
        "title": "era. | logo reveal",
        "youtubeId": "O7T1Rf-2kI8",
        "duration": 13
      }
    ],
    "url": "https://www.youtube.com/watch?v=O7T1Rf-2kI8",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "film-9vWir4YbbJ8",
    "name": "brandbun",
    "category": "Media",
    "description": "Logo animation",
    "tagline": "brandbun | logo animation",
    "detail": "",
    "mediaType": "film",
    "videos": [
      {
        "title": "brandbun | logo animation",
        "youtubeId": "9vWir4YbbJ8",
        "duration": 8
      }
    ],
    "url": "https://www.youtube.com/watch?v=9vWir4YbbJ8",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "film-nu6ck5VoM3U",
    "name": "you. are. left.",
    "category": "Media",
    "description": "Experimental video",
    "tagline": "you are left",
    "detail": "",
    "mediaType": "film",
    "videos": [
      {
        "title": "you. are. left.",
        "youtubeId": "nu6ck5VoM3U",
        "duration": 52
      }
    ],
    "url": "https://www.youtube.com/watch?v=nu6ck5VoM3U",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "film-fdxEiVy-p94",
    "name": "TWO EIGHTEEN",
    "category": "Media",
    "description": "Short film",
    "tagline": "Short film",
    "detail": "",
    "mediaType": "film",
    "videos": [
      {
        "title": "TWO EIGHTEEN | SHORT FILM",
        "youtubeId": "nkNwwCuu94E",
        "duration": 260
      },
      {
        "title": "TWO EIGHTEEN | TEASER",
        "youtubeId": "fdxEiVy-p94",
        "duration": 26
      }
    ],
    "url": "https://www.youtube.com/watch?v=nkNwwCuu94E",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "media-surfthemusic",
    "name": "Surf The Music",
    "category": "Media",
    "description": "Electronic music, remixes and visualisers.",
    "tagline": "Video editing",
    "detail": "Videos made and edited with Leo Lune.",
    "symbol": "▷",
    "bg": "#e8e7e2",
    "url": "https://www.youtube.com/@SurfTheMusic",
    "media": [],
    "mediaType": "channel",
    "videos": [
      {
        "title": "Paper Skies - Atmosphere ft Cluda",
        "youtubeId": "QKdHFNuzSYk",
        "duration": 229
      },
      {
        "title": "Passion Pit - Sleepyhead (Two Friends Remix)",
        "youtubeId": "8FjgwoaFiuM",
        "duration": 172
      },
      {
        "title": "Squalzz X Rickie Nolls - Different Now Ft Elle Vee",
        "youtubeId": "v8oBV7hTLKw",
        "duration": 208
      },
      {
        "title": "Undertale - Megalovania (Oscar Santos Remix) 🎃",
        "youtubeId": "sBo3a247_tE",
        "duration": 235
      },
      {
        "title": "Red Roses Realm - 1000 Scars 🌹",
        "youtubeId": "wX0Wh0adqm4",
        "duration": 208
      },
      {
        "title": "Breathless - Hooked On You ♥",
        "youtubeId": "J84q1YQBsRQ",
        "duration": 198
      },
      {
        "title": "Sawphonics & Neofall - Besnow",
        "youtubeId": "TM0Ak_tKfO4",
        "duration": 272
      },
      {
        "title": "Flume & Galantis - Runaway x You & Me (Herobust Mashup)",
        "youtubeId": "-tL-fmsAo8I",
        "duration": 286
      },
      {
        "title": "Eloi El - Frozen 🧊",
        "youtubeId": "DPm71gyOEws",
        "duration": 198
      },
      {
        "title": "BabyJake - Cigarettes on Patios",
        "youtubeId": "zHSyEzXni9A",
        "duration": 208
      },
      {
        "title": "Cash Cash - Kiss The Sky 💲",
        "youtubeId": "vb2xO9H7goI",
        "duration": 226
      },
      {
        "title": "Elephante - Diamond Days ❤",
        "youtubeId": "jHtFxsjEjDM",
        "duration": 258
      },
      {
        "title": "Loona - Vamos A La Playa (Milk N Cooks Remix) [CLASSIC]",
        "youtubeId": "kWzWv7TKxCc",
        "duration": 293
      },
      {
        "title": "Anki - Adrift",
        "youtubeId": "4syQbmq-XzQ",
        "duration": 292
      },
      {
        "title": "Daniel Simmons X 6TH STREET - Back In Love",
        "youtubeId": "lQNIaGcBILI",
        "duration": 211
      },
      {
        "title": "Gattuso & Disco Killerz - Million Things (Squalzz Remix)",
        "youtubeId": "h3815YrcLKY",
        "duration": 176
      },
      {
        "title": "Breathless - Bloom 🌸",
        "youtubeId": "kOsstILHAbI",
        "duration": 181
      },
      {
        "title": "Spinner Sunny - Shankara",
        "youtubeId": "ajcXXda8F1A",
        "duration": 191
      },
      {
        "title": "Madeon - All My Friends (Redza Remix)",
        "youtubeId": "ORvUO8Hk1MI",
        "duration": 150
      },
      {
        "title": "Hoobs - Make It Easy (feat. Madeline Rosene)",
        "youtubeId": "4_fjnAnotN0",
        "duration": 281
      },
      {
        "title": "Good Gasoline - Heart in Tokyo",
        "youtubeId": "d93OnaLQdIw",
        "duration": 226
      },
      {
        "title": "Fackle - Call Me",
        "youtubeId": "yYZo7f_YhFk",
        "duration": 226
      },
      {
        "title": "Codeko - All Night (Feat. Trevor Jackson)",
        "youtubeId": "I8nMHDqqdQs",
        "duration": 183
      },
      {
        "title": "Said The Sky & Kwesi - All I Got (GhostDragon Remix)",
        "youtubeId": "VLvxsDbF7PM",
        "duration": 313
      },
      {
        "title": "The Chainsmokers - This Feeling (Pilton Remix)",
        "youtubeId": "D6aKVhqsfcY",
        "duration": 189
      },
      {
        "title": "The Chainsmokers - Somebody (Pilton remix)",
        "youtubeId": "-hilAP0jBSY",
        "duration": 189
      },
      {
        "title": "Neovaii - Chase Pop",
        "youtubeId": "LG0HP6mP378",
        "duration": 211
      },
      {
        "title": "Prince Fox - Trust",
        "youtubeId": "zh1ufxB2Yys",
        "duration": 204
      },
      {
        "title": "Lauv Ft. Julia Michaels - There's No Way (LZRD Remix)",
        "youtubeId": "mmwfYpfynZk",
        "duration": 237
      },
      {
        "title": "Ninski - Saint (ft. Malik Elijah)",
        "youtubeId": "0lSeXPI8cB4",
        "duration": 196
      }
    ]
  },
  {
    "id": "media-mikeyrollhd",
    "name": "MikeyRoll",
    "category": "Media",
    "description": "Travel, boxing and life on the move.",
    "tagline": "Video editing",
    "detail": "",
    "mediaType": "channel",
    "videos": [
      {
        "title": "Life in Ghana 🇬🇭",
        "youtubeId": "RO8JbEFOc1E",
        "duration": 2235
      },
      {
        "title": "Exploring & Boxing in Ghana 🇬🇭",
        "youtubeId": "DGXAbUM5zk0",
        "duration": 1507
      },
      {
        "title": "Beach Days in Ghana 🇬🇭",
        "youtubeId": "2yClrP_QaGA",
        "duration": 1458
      },
      {
        "title": "🇬🇭 Ghana be a good one",
        "youtubeId": "wbgNF-R2Zhk",
        "duration": 831
      },
      {
        "title": "Please stop scrolling.",
        "youtubeId": "AxC4dDxUh50",
        "duration": 1249
      },
      {
        "title": "Surviving Fatal Fury London 🥊",
        "youtubeId": "rbkMqH59ASU",
        "duration": 406
      },
      {
        "title": "Fishing & Thai BBQ 🎣🔥🇹🇭 #thailand",
        "youtubeId": "mcykWgYJpBg",
        "duration": 1035
      },
      {
        "title": "48 Hours in a Thai Monastery 🏯🧘‍♂️",
        "youtubeId": "sfmzVZxWJM4",
        "duration": 1587
      },
      {
        "title": "Chasing Waterfalls & Throwing Punches in Pai 🥊💦",
        "youtubeId": "97YhVnpPvbU",
        "duration": 508
      },
      {
        "title": "Pai to Chiang Mai! 🚨🇹🇭  THAILAND JOURNEY",
        "youtubeId": "VpNULGYdZ6k",
        "duration": 721
      },
      {
        "title": "I got the NOROVIRUS in Thailand...",
        "youtubeId": "jF4D6SkrZwE",
        "duration": 247
      },
      {
        "title": "Skate Friends in Thailand",
        "youtubeId": "mWnm6WMx3x0",
        "duration": 219
      },
      {
        "title": "Muay Thai Thailand",
        "youtubeId": "iNn8L9B5KVs",
        "duration": 180
      },
      {
        "title": "(THAILAND) Spending £1 in 7-Eleven",
        "youtubeId": "7ubv3T7SHUE",
        "duration": 376
      },
      {
        "title": "First week in Thailand",
        "youtubeId": "WzipKMuY-v4",
        "duration": 496
      },
      {
        "title": "Friday Morning (Day 4) in Thailand!",
        "youtubeId": "w9855x8PYwQ",
        "duration": 117
      },
      {
        "title": "They're Making a Documentary on Me.",
        "youtubeId": "PXhcSmqZLXY",
        "duration": 1156
      }
    ],
    "url": "https://www.youtube.com/@mikeyrollHD",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "media-serenitymusicnow",
    "name": "Serenity Music Now",
    "category": "Media",
    "description": "Lo-fi sounds and laid-back music visuals.",
    "tagline": "Video editing",
    "detail": "Videos made and edited with Leo Lune.",
    "symbol": "▷",
    "bg": "#e8e7e2",
    "url": "https://www.youtube.com/@SerenityMusicNow",
    "media": [],
    "mediaType": "channel",
    "videos": [
      {
        "title": "Lofiverse - Back To 🌧️",
        "youtubeId": "r-JbG1-aWtw",
        "duration": 158
      },
      {
        "title": "Mugensoul - Clouds in My 30s 🌧️",
        "youtubeId": "Ryqbwx2au1E",
        "duration": 127
      },
      {
        "title": "Kendrick Lamar - N95 (Lee Rawne Remix) (Lo-Fi) 🌧️",
        "youtubeId": "ZDjButTqBQc",
        "duration": 171
      },
      {
        "title": "Sharmz - Invincible (but it's lofi hip-hop) 🌧️",
        "youtubeId": "0XhmoIgD7Yw",
        "duration": 129
      },
      {
        "title": "60Rats - neglectful (Vocaloid Lo-Fi) 🌧️",
        "youtubeId": "bMy5hEo1mW4",
        "duration": 139
      },
      {
        "title": "BUZZCUT - Pixel Jazz 🌧️",
        "youtubeId": "FLPeKnWRyFw",
        "duration": 251
      },
      {
        "title": "NoViCe - w e e k e n d. 🌧️",
        "youtubeId": "zrVFNur6_NI",
        "duration": 123
      },
      {
        "title": "Cry At The Disco - Aegean Sea 🌧️",
        "youtubeId": "l7wWwepjmJs",
        "duration": 215
      },
      {
        "title": "Brody Wyatt - My Home 🌧️",
        "youtubeId": "USD4prYoxJI",
        "duration": 105
      },
      {
        "title": "Scanwave - Space Cowboy 🌧️",
        "youtubeId": "ZNB7jJdW6zg",
        "duration": 136
      },
      {
        "title": "AtomicMan - A3RO 🌧️",
        "youtubeId": "OxRz93CUtyo",
        "duration": 272
      },
      {
        "title": "Kyoto Lo-Fi - Lipstick 🌧️",
        "youtubeId": "ldiCFsAW0tQ",
        "duration": 290
      },
      {
        "title": "Shipwreck Paradise - lofi anime v2",
        "youtubeId": "L1L-vWnF73g",
        "duration": 125
      },
      {
        "title": "RIVEN - Rainy Warmth Lo-Fi",
        "youtubeId": "hUM1OgkO-k4",
        "duration": 473
      },
      {
        "title": "JiveRufus - Anthem",
        "youtubeId": "m7wI3iOFn_E",
        "duration": 147
      },
      {
        "title": "YersiPes - Lo-Fi Girl Under Rain",
        "youtubeId": "8Vr94G_HLFo",
        "duration": 350
      },
      {
        "title": "$innaday - LightSpeedLofi",
        "youtubeId": "dB6R8g1X_zw",
        "duration": 256
      },
      {
        "title": "Brody Wyatt - Ocarina Lofi",
        "youtubeId": "uJeJhlcXWNw",
        "duration": 86
      },
      {
        "title": "trek star - haunted",
        "youtubeId": "wKu0hzV4VVM",
        "duration": 144
      },
      {
        "title": "VirtueXII - Don't share my secrets",
        "youtubeId": "9ftmQARvqo8",
        "duration": 173
      },
      {
        "title": "Silken - Goodbye Kiss",
        "youtubeId": "UlInx33wRyQ",
        "duration": 115
      },
      {
        "title": "Scanwave - Heart Like Hero",
        "youtubeId": "-AQXl2erQc0",
        "duration": 146
      },
      {
        "title": "Captain Jack - Sal & Amanda",
        "youtubeId": "1lhtjsqPBlI",
        "duration": 296
      },
      {
        "title": "Dreadboii - Don't Know (Anymore)",
        "youtubeId": "KWxQMRKgFNc",
        "duration": 154
      },
      {
        "title": "BombTropica - Life",
        "youtubeId": "QYWu0zC008A",
        "duration": 98
      },
      {
        "title": "ap7nas - Goodbye",
        "youtubeId": "56jr9zWtXtE",
        "duration": 182
      },
      {
        "title": "3x - Quiet hell (Prod. 3X)",
        "youtubeId": "CqlHMTRYYTQ",
        "duration": 187
      },
      {
        "title": "DJ Cones - Stillness Speaks",
        "youtubeId": "kZ22SaSV_Oo",
        "duration": 130
      },
      {
        "title": "Silken - We Work",
        "youtubeId": "WVTmFQPDjXQ",
        "duration": 154
      },
      {
        "title": "Titteebounce - Babydoll",
        "youtubeId": "_8MfKYt2aKA",
        "duration": 220
      }
    ]
  },
  {
    "id": "media-itpdmovies",
    "name": "ITPD Movies",
    "category": "Media",
    "description": "Classic cinema and full-length vintage films.",
    "tagline": "Video editing",
    "detail": "Videos made and edited with Leo Lune.",
    "symbol": "▷",
    "bg": "#e8e7e2",
    "url": "https://www.youtube.com/@ITPDmovies",
    "media": [],
    "mediaType": "channel",
    "videos": [
      {
        "title": "The Bat Whispers (1930) | Full Movie | American pre-Code mystery film directed by Roland West",
        "youtubeId": "IYFmneATcLA",
        "duration": 5116
      },
      {
        "title": "House on Haunted Hill (1959) | Full Movie | William Castle’s Cult Classic Starring Vincent Price",
        "youtubeId": "s4MociUzsWM",
        "duration": 4442
      },
      {
        "title": "Carnival of Souls (1962) | Full Movie | Herk Harvey’s Cult Classic Horror Film",
        "youtubeId": "c4hiYCM5Pr8",
        "duration": 4948
      },
      {
        "title": "Night of the Living Dead (1968) | Full Movie | George A. Romero’s Classic Horror Film",
        "youtubeId": "eURgwfLb7Qs",
        "duration": 5756
      },
      {
        "title": "The Man From Beyond (1922) | Silent Fantasy Drama Starring Harry Houdini | Full Movie",
        "youtubeId": "ZmzaYV8vw84",
        "duration": 3645
      },
      {
        "title": "Salomé (1922) | Full Movie with Musical Score | Silent Experimental Fantasy | Starring Alla Nazimova",
        "youtubeId": "zx7fBNCb_rs",
        "duration": 4411
      },
      {
        "title": "Now You’re Talking (1927) | Silent Animated Telephone Instructional Short",
        "youtubeId": "1piB8x77bPo",
        "duration": 535
      },
      {
        "title": "The General (1926) – Buster Keaton Silent Film (HD with Musical Score)",
        "youtubeId": "Elg5nP8HxaU",
        "duration": 4724
      }
    ]
  },
  {
    "id": "film-cR0mrdPaqfg",
    "name": "Just Punch Harder",
    "category": "Media",
    "description": "Film project",
    "tagline": "Film project",
    "detail": "",
    "mediaType": "film",
    "videos": [
      {
        "title": "Just Punch Harder",
        "youtubeId": "cR0mrdPaqfg",
        "duration": 229
      }
    ],
    "url": "https://www.youtube.com/watch?v=cR0mrdPaqfg",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  },
  {
    "id": "media-monkey4media",
    "name": "Monkey4Media",
    "category": "Media",
    "description": "Original short films, comedy and conversations behind the scenes.",
    "tagline": "Film and video",
    "detail": "",
    "mediaType": "channel",
    "videos": [
      {
        "title": "TWO EIGHTEEN | Short film",
        "youtubeId": "nkNwwCuu94E",
        "duration": 260
      },
      {
        "title": "TWO EIGHTEEN | Official Teaser",
        "youtubeId": "fdxEiVy-p94",
        "duration": 26
      },
      {
        "title": "Johan Wickholm Talks “A Conversation Between Friends” | MKCTV exclusive",
        "youtubeId": "IqYOxdueVFo",
        "duration": 749
      },
      {
        "title": "A Conversation Between Friends (2026) | Official Short Film",
        "youtubeId": "rJcOox3ayHU",
        "duration": 836
      }
    ],
    "url": "https://www.youtube.com/@Monkey4MediaTV/videos",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  }
];
