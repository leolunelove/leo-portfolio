function artwork(slug,name,width,height){
 const path='assets/artwork/'+slug;
 const icon=path+'-preview.webp',iconSmall=path+'-small.webp';
 return {
  id:'art-'+slug,name,category:'Artwork',description:'Artwork',tagline:'Artwork by Leo Lune',detail:'',
  icon,bg:'#eceae5',url:null,width,height,iconSmall,iconWidth:800,
  media:[{src:path+'.webp',preview:icon,caption:name,alt:name,width,height,previewWidth:800,small:iconSmall}]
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
    "url": "https://brandbun.ink/",
    "role": "Brand identity, product design and development.",
    "iconSmall": "assets/branding/brandbun/11-small.webp",
    "iconWidth": 800
  },
  {
    "id": "calpernia",
    "name": "Calpernia",
    "category": "Branding",
    "description": "Branding & Identity",
    "tagline": "A refreshed identity for an affordable hemp and CBD lifestyle shop.",
    "detail": "",
    "icon": "assets/branding/calpernia/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/calpernia/01.webp",
        "caption": "Calpernia",
        "alt": "Calpernia — Branding & Identity",
        "width": 1400,
        "height": 1096,
        "preview": "assets/branding/calpernia/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/calpernia/01-small.webp"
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
    "name": "Flowstone",
    "category": "Branding",
    "description": "Branding & Identity",
    "tagline": "Brand identity and packaging for a hemp and CBD lifestyle brand.",
    "detail": "",
    "icon": "assets/branding/flowstone/01-preview.webp",
    "bg": "#eceae5",
    "media": [
      {
        "src": "assets/branding/flowstone/01.webp",
        "caption": "Flowstone",
        "alt": "Flowstone — Branding & Identity",
        "width": 1920,
        "height": 1080,
        "preview": "assets/branding/flowstone/01-preview.webp",
        "previewWidth": 800,
        "small": "assets/branding/flowstone/01-small.webp"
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
  artwork("you-dont-drag-anyone-else-with-you","You Don't Drag Anyone Else With You",1080,1440),
  artwork("start-again","Start Again",1080,1440),
  artwork("would-you-want-it","Would You Want It?",1080,1440),
  artwork("sk8r","SK8R",1080,1440),
  artwork("dark-triad","Dark Triad",1080,1440),
  artwork("borderlands-3-moze","Borderlands 3 Moze",1080,1440),
  artwork("healthy-people","Healthy People",1080,1440),
  artwork("bite-of-distress","Bite Of Distress",1080,1440),
  artwork("so-soon","So Soon",1086,1448),
  artwork("made-home","Made Home",1080,1440),
  artwork("wow-ethan","Great Moves. Keep It Up.",1080,1440),
  artwork("moody","Moody",1080,1440),
  artwork("i-hope-this-email-finds-you-well","I Hope This Email Finds You Well",1080,1440),
  artwork("scary-nights","Scary Nights",1080,1440),
  artwork("as-written","As Written",1080,1440),
  artwork("im-half-crazy","I’m Half Crazy",1080,1440),
  artwork("i-want-to-beat-somebody-up","I Want To Beat Somebody Up",1080,1440),
  artwork("xtcy","XTCY",1080,1440),
  artwork("slide-might","Slide Might",1080,1440),
  artwork("for-the-hoodie","For The Hoodie",1080,1440),
  artwork("cry-for-you","Cry For You",1080,1440),
  artwork("why","Why",1080,1440),
  artwork("high-and-lows","High And Lows",1080,1440),
  artwork("selfie","Selfie",1080,1440),
  artwork("who-made-you-king","Who Made You King",1080,1440),
  artwork("famous","Famous",1080,1440),
  artwork("smoking-crack-is-bad","Smoking Crack Is Bad",1080,1440),
  artwork("sensory","Sensory",1080,1440),
  artwork("fingertips-1","Fingertips",1080,1440),
  artwork("blue-sky-drifting-by","Blue Sky Drifting By",1080,1440),
  artwork("oddly-specific","Oddly Specific",1080,1440),
  artwork("hothat","Hot Hat",1080,1440),
  artwork("fear","Fear",1080,1350),
  artwork("exactly-as-expected","Exactly As Expected",1080,1350),
  artwork("she-want-that-iron-man","She Want That Iron Man",1080,1350),
  artwork("spiderman","Spiderman",1080,1350),
  artwork("runaway","Runaway",1080,1350),
  artwork("stylish","Stylish",1080,1350),
  artwork("need-a-hand","Need A Hand",1080,1350),
  artwork("dead-air","Dead Air",1080,1350),
  artwork("one-thousand","One Thousand",1080,1350),
  artwork("i-don-t-want-you","I Don't Want You",4096,4096),
  artwork("vision","Vision",1080,1350),
  artwork("ghost","Ghost",900,900),
  artwork("despite-everything","Despite Everything",1080,1350),
  artwork("out-of-this-world","Out Of This World",1080,1350),
  artwork("red-lips","Red Lips",1080,1350),
  artwork("bully-live","Bully Live",1080,1350),
  artwork("can-i-kick-it","Can I Kick It?",1080,1350),
  artwork("partner-clean","Partner Clean",1080,1350),
  artwork("till-3am","Till 3am",1080,1350),
  artwork("can-you-say-the-same","Can You Say The Same",1080,1350),
  artwork("we-don-t-trust-you","We Don't Trust You",1080,1350),
  artwork("kylo-ren-stand","Kylo Ren Stand",1080,1350),
  artwork("we-go-next","We Go Next",1080,1350),
  artwork("euphoric","Euphoric",1080,1350),
  artwork("all-day","All Day",1080,1350),
  artwork("marty-supreme-ii","Marty Supreme II",1080,1350),
  artwork("crystal","Crystal",900,900),
  artwork("quick-break","Quick Break",1080,1350),
  artwork("frog","Frog",1080,1350),
  artwork("the-coldest-story","The Coldest Story",1080,1350),
  artwork("snoopy-sunday","Snoopy Sunday",1080,1350),
  artwork("playable","Playable",1080,1350),
  artwork("loving-you-is-easy","Loving You Is Easy",1080,1350),
  artwork("sunken","Sunken",1080,1350),
  artwork("marty-supreme","Marty Supreme",1080,1350),
  artwork("just-you","Just You",1080,1350),
  artwork("the-comfort-of-nothing","The Comfort of Nothing",1080,1350),
  artwork("stress","Stress",1080,1350),
  artwork("meet-your-match","Meet Your Match",1080,1350),
  artwork("maul","Maul",1080,1350),
  artwork("do-something-imperfectly-or-do-nothing-flawlessly","Do Something Imperfectly Or Do Nothing Flawlessly",1080,1350),
  artwork("punk-love","Punk Love",900,900),
  artwork("interstellar","Interstellar",1080,1350),
  artwork("punisher","Punisher",1080,1350),
  artwork("inside","Inside",1080,1350),
  artwork("pink-dress","Pink Dress",1080,1350),
  artwork("6pm-on-monday","6pm On Monday",1080,1350),
  artwork("the-bat","The Bat",1080,1350),
  artwork("man-slips-on-banana","Man Slips On Banana",900,900),
  artwork("weekend","Weekend",1080,1350),
  artwork("porter-x-skrill","Porter x Skrill",1080,1350),
  artwork("themself","Themself",1080,1350),
  artwork("xan","Xan",1080,1350),
  artwork("prawn","Prawn",1080,1350),
  artwork("should-smile","Should Smile",1080,1350),
  artwork("white-lines","White Lines",1080,1350),
  artwork("long-way-ahead","Long Way Ahead",1080,1350),
  artwork("i-thought-of-you-and-made-a-playlist","I Thought Of You And Made A Playlist",1080,1350),
  artwork("sleepyhead","Sleepyhead",1080,1350),
  artwork("forder","Forder",1080,1350),
  artwork("fly-me-away","Fly Me Away",1080,1350),
  artwork("stay-happy","Stay Happy",1080,1350),
  artwork("you-need-a-break","You Need A Break",1080,1350),
  artwork("shawty","Shawty",1080,1350),
  artwork("better-call-saul","Better Call Saul",1015,1350),
  artwork("the-last-photograph","The Last Photograph",1080,1350),
  artwork("bleach","Bleach",1080,1350),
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
        "youtubeId": "nkNwwCuu94E"
      },
      {
        "title": "TWO EIGHTEEN | TEASER",
        "youtubeId": "fdxEiVy-p94"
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
        "youtubeId": "QKdHFNuzSYk"
      },
      {
        "title": "Passion Pit - Sleepyhead (Two Friends Remix)",
        "youtubeId": "8FjgwoaFiuM"
      },
      {
        "title": "Squalzz X Rickie Nolls - Different Now Ft Elle Vee",
        "youtubeId": "v8oBV7hTLKw"
      },
      {
        "title": "Undertale - Megalovania (Oscar Santos Remix) 🎃",
        "youtubeId": "sBo3a247_tE"
      },
      {
        "title": "Red Roses Realm - 1000 Scars 🌹",
        "youtubeId": "wX0Wh0adqm4"
      },
      {
        "title": "Breathless - Hooked On You ♥",
        "youtubeId": "J84q1YQBsRQ"
      },
      {
        "title": "Sawphonics & Neofall - Besnow",
        "youtubeId": "TM0Ak_tKfO4"
      },
      {
        "title": "Flume & Galantis - Runaway x You & Me (Herobust Mashup)",
        "youtubeId": "-tL-fmsAo8I"
      },
      {
        "title": "Eloi El - Frozen 🧊",
        "youtubeId": "DPm71gyOEws"
      },
      {
        "title": "BabyJake - Cigarettes on Patios",
        "youtubeId": "zHSyEzXni9A"
      },
      {
        "title": "Cash Cash - Kiss The Sky 💲",
        "youtubeId": "vb2xO9H7goI"
      },
      {
        "title": "Elephante - Diamond Days ❤",
        "youtubeId": "jHtFxsjEjDM"
      },
      {
        "title": "Loona - Vamos A La Playa (Milk N Cooks Remix) [CLASSIC]",
        "youtubeId": "kWzWv7TKxCc"
      },
      {
        "title": "Anki - Adrift",
        "youtubeId": "4syQbmq-XzQ"
      },
      {
        "title": "Daniel Simmons X 6TH STREET - Back In Love",
        "youtubeId": "lQNIaGcBILI"
      },
      {
        "title": "Gattuso & Disco Killerz - Million Things (Squalzz Remix)",
        "youtubeId": "h3815YrcLKY"
      },
      {
        "title": "Breathless - Bloom 🌸",
        "youtubeId": "kOsstILHAbI"
      },
      {
        "title": "Spinner Sunny - Shankara",
        "youtubeId": "ajcXXda8F1A"
      },
      {
        "title": "Madeon - All My Friends (Redza Remix)",
        "youtubeId": "ORvUO8Hk1MI"
      },
      {
        "title": "Hoobs - Make It Easy (feat. Madeline Rosene)",
        "youtubeId": "4_fjnAnotN0"
      },
      {
        "title": "Good Gasoline - Heart in Tokyo",
        "youtubeId": "d93OnaLQdIw"
      },
      {
        "title": "Fackle - Call Me",
        "youtubeId": "yYZo7f_YhFk"
      },
      {
        "title": "Codeko - All Night (Feat. Trevor Jackson)",
        "youtubeId": "I8nMHDqqdQs"
      },
      {
        "title": "Said The Sky & Kwesi - All I Got (GhostDragon Remix)",
        "youtubeId": "VLvxsDbF7PM"
      },
      {
        "title": "The Chainsmokers - This Feeling (Pilton Remix)",
        "youtubeId": "D6aKVhqsfcY"
      },
      {
        "title": "The Chainsmokers - Somebody (Pilton remix)",
        "youtubeId": "-hilAP0jBSY"
      },
      {
        "title": "Neovaii - Chase Pop",
        "youtubeId": "LG0HP6mP378"
      },
      {
        "title": "Prince Fox - Trust",
        "youtubeId": "zh1ufxB2Yys"
      },
      {
        "title": "Lauv Ft. Julia Michaels - There's No Way (LZRD Remix)",
        "youtubeId": "mmwfYpfynZk"
      },
      {
        "title": "Ninski - Saint (ft. Malik Elijah)",
        "youtubeId": "0lSeXPI8cB4"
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
        "youtubeId": "RO8JbEFOc1E"
      },
      {
        "title": "Exploring & Boxing in Ghana 🇬🇭",
        "youtubeId": "DGXAbUM5zk0"
      },
      {
        "title": "Beach Days in Ghana 🇬🇭",
        "youtubeId": "2yClrP_QaGA"
      },
      {
        "title": "🇬🇭 Ghana be a good one",
        "youtubeId": "wbgNF-R2Zhk"
      },
      {
        "title": "Please stop scrolling.",
        "youtubeId": "AxC4dDxUh50"
      },
      {
        "title": "Surviving Fatal Fury London 🥊",
        "youtubeId": "rbkMqH59ASU"
      },
      {
        "title": "Fishing & Thai BBQ 🎣🔥🇹🇭 #thailand",
        "youtubeId": "mcykWgYJpBg"
      },
      {
        "title": "48 Hours in a Thai Monastery 🏯🧘‍♂️",
        "youtubeId": "sfmzVZxWJM4"
      },
      {
        "title": "Chasing Waterfalls & Throwing Punches in Pai 🥊💦",
        "youtubeId": "97YhVnpPvbU"
      },
      {
        "title": "Pai to Chiang Mai! 🚨🇹🇭  THAILAND JOURNEY",
        "youtubeId": "VpNULGYdZ6k"
      },
      {
        "title": "I got the NOROVIRUS in Thailand...",
        "youtubeId": "jF4D6SkrZwE"
      },
      {
        "title": "Skate Friends in Thailand",
        "youtubeId": "mWnm6WMx3x0"
      },
      {
        "title": "Muay Thai Thailand",
        "youtubeId": "iNn8L9B5KVs"
      },
      {
        "title": "(THAILAND) Spending £1 in 7-Eleven",
        "youtubeId": "7ubv3T7SHUE"
      },
      {
        "title": "First week in Thailand",
        "youtubeId": "WzipKMuY-v4"
      },
      {
        "title": "Friday Morning (Day 4) in Thailand!",
        "youtubeId": "w9855x8PYwQ"
      },
      {
        "title": "They're Making a Documentary on Me.",
        "youtubeId": "PXhcSmqZLXY"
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
        "youtubeId": "r-JbG1-aWtw"
      },
      {
        "title": "Mugensoul - Clouds in My 30s 🌧️",
        "youtubeId": "Ryqbwx2au1E"
      },
      {
        "title": "Kendrick Lamar - N95 (Lee Rawne Remix) (Lo-Fi) 🌧️",
        "youtubeId": "ZDjButTqBQc"
      },
      {
        "title": "Sharmz - Invincible (but it's lofi hip-hop) 🌧️",
        "youtubeId": "0XhmoIgD7Yw"
      },
      {
        "title": "60Rats - neglectful (Vocaloid Lo-Fi) 🌧️",
        "youtubeId": "bMy5hEo1mW4"
      },
      {
        "title": "BUZZCUT - Pixel Jazz 🌧️",
        "youtubeId": "FLPeKnWRyFw"
      },
      {
        "title": "NoViCe - w e e k e n d. 🌧️",
        "youtubeId": "zrVFNur6_NI"
      },
      {
        "title": "Cry At The Disco - Aegean Sea 🌧️",
        "youtubeId": "l7wWwepjmJs"
      },
      {
        "title": "Brody Wyatt - My Home 🌧️",
        "youtubeId": "USD4prYoxJI"
      },
      {
        "title": "Scanwave - Space Cowboy 🌧️",
        "youtubeId": "ZNB7jJdW6zg"
      },
      {
        "title": "AtomicMan - A3RO 🌧️",
        "youtubeId": "OxRz93CUtyo"
      },
      {
        "title": "Kyoto Lo-Fi - Lipstick 🌧️",
        "youtubeId": "ldiCFsAW0tQ"
      },
      {
        "title": "Shipwreck Paradise - lofi anime v2",
        "youtubeId": "L1L-vWnF73g"
      },
      {
        "title": "RIVEN - Rainy Warmth Lo-Fi",
        "youtubeId": "hUM1OgkO-k4"
      },
      {
        "title": "JiveRufus - Anthem",
        "youtubeId": "m7wI3iOFn_E"
      },
      {
        "title": "YersiPes - Lo-Fi Girl Under Rain",
        "youtubeId": "8Vr94G_HLFo"
      },
      {
        "title": "$innaday - LightSpeedLofi",
        "youtubeId": "dB6R8g1X_zw"
      },
      {
        "title": "Brody Wyatt - Ocarina Lofi",
        "youtubeId": "uJeJhlcXWNw"
      },
      {
        "title": "trek star - haunted",
        "youtubeId": "wKu0hzV4VVM"
      },
      {
        "title": "VirtueXII - Don't share my secrets",
        "youtubeId": "9ftmQARvqo8"
      },
      {
        "title": "Silken - Goodbye Kiss",
        "youtubeId": "UlInx33wRyQ"
      },
      {
        "title": "Scanwave - Heart Like Hero",
        "youtubeId": "-AQXl2erQc0"
      },
      {
        "title": "Captain Jack - Sal & Amanda",
        "youtubeId": "1lhtjsqPBlI"
      },
      {
        "title": "Dreadboii - Don't Know (Anymore)",
        "youtubeId": "KWxQMRKgFNc"
      },
      {
        "title": "BombTropica - Life",
        "youtubeId": "QYWu0zC008A"
      },
      {
        "title": "ap7nas - Goodbye",
        "youtubeId": "56jr9zWtXtE"
      },
      {
        "title": "3x - Quiet hell (Prod. 3X)",
        "youtubeId": "CqlHMTRYYTQ"
      },
      {
        "title": "DJ Cones - Stillness Speaks",
        "youtubeId": "kZ22SaSV_Oo"
      },
      {
        "title": "Silken - We Work",
        "youtubeId": "WVTmFQPDjXQ"
      },
      {
        "title": "Titteebounce - Babydoll",
        "youtubeId": "_8MfKYt2aKA"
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
        "youtubeId": "IYFmneATcLA"
      },
      {
        "title": "House on Haunted Hill (1959) | Full Movie | William Castle’s Cult Classic Starring Vincent Price",
        "youtubeId": "s4MociUzsWM"
      },
      {
        "title": "Carnival of Souls (1962) | Full Movie | Herk Harvey’s Cult Classic Horror Film",
        "youtubeId": "c4hiYCM5Pr8"
      },
      {
        "title": "Night of the Living Dead (1968) | Full Movie | George A. Romero’s Classic Horror Film",
        "youtubeId": "eURgwfLb7Qs"
      },
      {
        "title": "The Man From Beyond (1922) | Silent Fantasy Drama Starring Harry Houdini | Full Movie",
        "youtubeId": "ZmzaYV8vw84"
      },
      {
        "title": "Salomé (1922) | Full Movie with Musical Score | Silent Experimental Fantasy | Starring Alla Nazimova",
        "youtubeId": "zx7fBNCb_rs"
      },
      {
        "title": "Now You’re Talking (1927) | Silent Animated Telephone Instructional Short",
        "youtubeId": "1piB8x77bPo"
      },
      {
        "title": "The General (1926) – Buster Keaton Silent Film (HD with Musical Score)",
        "youtubeId": "Elg5nP8HxaU"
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
        "youtubeId": "cR0mrdPaqfg"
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
        "youtubeId": "nkNwwCuu94E"
      },
      {
        "title": "TWO EIGHTEEN | Official Teaser",
        "youtubeId": "fdxEiVy-p94"
      },
      {
        "title": "Johan Wickholm Talks “A Conversation Between Friends” | MKCTV exclusive",
        "youtubeId": "IqYOxdueVFo"
      },
      {
        "title": "A Conversation Between Friends (2026) | Official Short Film",
        "youtubeId": "rJcOox3ayHU"
      }
    ],
    "url": "https://www.youtube.com/@Monkey4MediaTV/videos",
    "media": [],
    "bg": "#e8e7e2",
    "symbol": "▷"
  }
];
