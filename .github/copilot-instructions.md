# 11ty Podcast Website Project

## Project Overview
This is an 11ty (Eleventy) static site generator project that fetches a podcast RSS feed and generates a website with show information and individual episode pages with audio players.

## Project Structure
- `_data/` - Contains data files that fetch and parse the podcast RSS feed
- `_includes/` - Contains layouts and partial templates
- `src/` - Source files for pages and content
- `css/` - Stylesheet files
- `.eleventy.js` - 11ty configuration file

## Setup Instructions
1. Install dependencies: `npm install`
2. Configure podcast RSS feed URL in `_data/podcast.js`
3. Build the site: `npm run build`
4. Serve locally: `npm run serve`

## Technologies Used
- Eleventy (11ty) - Static site generator
- Node.js - JavaScript runtime
- xml2js - RSS feed parsing
- node-fetch - Fetching RSS feed data
