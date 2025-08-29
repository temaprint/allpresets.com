# AllPresets.com

![AllPresets1](public/AllPresets1.png)
![AllPresets2](public/AllPresets2.png)

A comprehensive collection of free Lightroom presets for photographers of all skill levels. Built with Astro to provide a fast, modern browsing experience for discovering and downloading photography presets.

## About

AllPresets.com is a curated collection of professional-grade Lightroom presets covering various photography styles including:

- Portrait photography
- Landscape and nature
- Fashion and lifestyle
- Wedding photography
- Food photography
- Street photography
- Black & white effects
- Vintage and film looks
- And many more categories

## 🚀 Project Structure

```text
/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── astro.svg
│   │   └── background.svg
│   ├── components/
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── PresetCard.astro
│   │   ├── PresetGrid.astro
│   │   ├── SearchBar.astro
│   │   ├── StructuredData.astro
│   │   └── Welcome.astro
│   ├── content/
│   │   ├── config.ts          # Content collection configuration
│   │   └── presets/           # Markdown files for each preset
│   ├── layouts/
│   │   └── Layout.astro       # Main layout component
│   └── pages/
│       ├── [...slug].astro    # Dynamic preset pages
│       ├── about.astro        # About page
│       ├── categories.astro   # Categories page
│       ├── how-to-install.astro # Installation guide
│       └── index.astro        # Homepage
├── astro.config.mjs           # Astro configuration
├── fix-images.cjs             # Image processing utility
├── fix-urls.cjs               # URL processing utility
├── package.json
└── tsconfig.json
```

## Content Management

The site uses Astro's content collections to manage preset data. Each preset is stored as a Markdown file in `src/content/presets/` with structured frontmatter including:

- Title and description
- Download link
- Category and tags
- Compatibility information
- Featured status

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`     |
| `npm run build`           | Build your production site to `./dist/`         |
| `npm run preview`         | Preview your build locally, before deploying    |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check`|
| `npm run astro -- --help` | Get help using the Astro CLI                    |

## Adding New Presets

To add a new preset to the collection:

1. Create a new `.md` file in `src/content/presets/`
2. Include the required frontmatter fields:
   ```yaml
   ---
   url: "/preset-name"
   title: "Preset Title"
   description: "Description of the preset (50-160 characters)"
   image: "https://example.com/preset-image.jpg"
   download_link: "https://example.com/download-link"
   category: "Portrait" # Optional
   compatibility: ["Lightroom Classic", "Lightroom CC"] # Optional
   featured: false # Optional
   tags: ["moody", "portrait", "warm"] # Optional
   ---
   ```
3. Add your preset description content below the frontmatter

## Utilities

The project includes utility scripts for content management:

- `fix-images.cjs` - Processes and optimizes preset images
- `fix-urls.cjs` - Validates and fixes URL formats

## Built With

- **[Astro](https://astro.build)** - Static site generator
- **[Astro Content Collections](https://docs.astro.build/en/guides/content-collections/)** - Content management
- **[@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)** - SEO sitemap generation

## Learn More

- [Astro Documentation](https://docs.astro.build)
- [Content Collections Guide](https://docs.astro.build/en/guides/content-collections/)
