# Podcast Web App with 11ty

A Spotify-inspired podcast web application built with 11ty (Eleventy) that fetches your podcast RSS feed and generates a modern, interactive single-page web app with persistent audio playback and multi-language support.

## Features

- 🎵 **Spotify-like Interface** - Three-column layout with sidebars and persistent bottom player
- 🎙️ **Automatic RSS Feed Parsing** - Fetches and displays all episodes from your podcast RSS feed
- 🎧 **Persistent Audio Player** - Play episodes with controls that stay visible while browsing
- ⏪ **Skip Controls** - Rewind 15s and forward 30s buttons for easy navigation
- 📱 **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- 🌍 **Multi-language Support** - Built-in translations for EN, ES, FR, IT, PT, and DE
- 🔗 **Subscription Links** - Quick links to Apple Podcasts, Spotify, Google Podcasts, and more
- 📄 **Episode Pagination** - Browse episodes 20 at a time with smooth navigation
- ⚡ **Fast Static Site** - Generated as static HTML for blazing-fast performance
- 🎨 **Dark Theme** - Modern flat design with Spotify-inspired colors

---

## 🚀 Quick Config & Deploy (No Local Installation)

Perfect for non-technical users who just want to get their podcast online quickly.

### Prerequisites
- A GitHub account (free)
- A Netlify account (free) - [Sign up at netlify.com](https://netlify.com)
- Your podcast RSS feed URL

### Step-by-Step Instructions

#### 1. Fork this Repository
1. Click the **Fork** button at the top right of this repository
2. This creates your own copy of the project

#### 2. Configure Your Podcast
1. In your forked repository, navigate to `_data/podcast.js`
2. Click the **pencil icon** (Edit this file)
3. Update these settings:

```javascript
const config = {
  rssFeedUrl: 'YOUR_RSS_FEED_URL_HERE',
  
  // Choose your language: 'en', 'es', 'fr', 'it', 'pt', or 'de'
  language: 'en',
  
  subscriptionLinks: {
    applePodcasts: 'YOUR_APPLE_PODCASTS_URL',     // Optional
    spotify: 'YOUR_SPOTIFY_URL',                  // Optional
    googlePodcasts: 'YOUR_GOOGLE_PODCASTS_URL',   // Optional
    overcast: 'YOUR_OVERCAST_URL',                // Optional
    pocketCasts: 'YOUR_POCKET_CASTS_URL'          // Optional
  }
};
```

4. Click **Commit changes**

> **Note:** Leave subscription link URLs empty (`''`) if you don't have them yet. Those links will be automatically hidden.

#### 3. Deploy to Netlify
1. Log in to [Netlify](https://app.netlify.com)
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub** and authorize Netlify to access your repositories
4. Select your forked podcast repository
5. Use these build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `_site`
6. Click **Deploy site**

#### 4. Done! 🎉
- Netlify will build your site (takes 1-2 minutes)
- You'll get a free URL like `random-name-12345.netlify.app`
- Your podcast web app is now live!

#### 5. (Optional) Custom Domain
1. In Netlify, go to **Site settings** → **Domain management**
2. Click **Add custom domain**
3. Follow the instructions to connect your own domain

### Updating Your Site
Whenever you update `podcast.js` or any files in GitHub, Netlify will automatically rebuild and deploy your site within minutes.

---

## 💻 Local Development Setup

For developers who want to customize the design or run the site locally.

### Prerequisites
- Node.js 14 or higher ([Download here](https://nodejs.org/))
- npm (comes with Node.js)
- A text editor (VS Code, Sublime Text, etc.)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Your Podcast

Edit `_data/podcast.js` and configure your settings:

```javascript
const config = {
  // Your podcast RSS feed URL
  rssFeedUrl: 'https://feeds.example.com/your-podcast-feed',
  
  // UI Language: 'en', 'es', 'fr', 'it', 'pt', or 'de'
  language: 'en',
  
  // Subscription links (leave empty to hide)
  subscriptionLinks: {
    applePodcasts: '',
    spotify: '',
    googlePodcasts: '',
    overcast: '',
    pocketCasts: ''
  }
};
```

### 3. Run Development Server

```bash
npm start
```

This will:
- Build the site
- Start a local server at `http://localhost:8080`
- Watch for file changes and reload automatically

### 4. Build for Production

```bash
npm run build
```

The static site will be generated in the `_site/` directory, ready to deploy.

---

## 📁 Project Structure

```
.
├── _data/
│   ├── podcast.js              # Configuration file
│   ├── podcastFetcher.js       # RSS feed fetching logic
│   └── translations/           # UI translations
│       ├── en.json             # English
│       ├── es.json             # Spanish
│       ├── fr.json             # French
│       ├── it.json             # Italian
│       ├── pt.json             # Portuguese
│       └── de.json             # German
├── _includes/
│   └── layout.njk              # Base HTML layout with player
├── css/
│   └── style.css               # Spotify-inspired dark theme
├── js/
│   └── app.js                  # Player controls & interactivity
├── src/
│   ├── index.njk               # Homepage with episodes list
│   └── episodes.njk            # Episode page template (legacy)
├── .eleventy.js                # 11ty configuration
├── package.json                # Project dependencies
└── README.md                   # This file
```

---

## 🎨 How It Works

### Architecture
The site is built as a single-page application (SPA) using static HTML:

1. **RSS Fetching** - `_data/podcastFetcher.js` fetches and parses your podcast RSS feed at build time
2. **Configuration** - `_data/podcast.js` provides settings and loads appropriate translations
3. **Layout** - `_includes/layout.njk` creates the Spotify-style three-column layout:
   - **Left sidebar:** Show artwork, info, and subscription links
   - **Main area:** Paginated episode list (20 per page)
   - **Right sidebar:** Episode details (shows when episode selected)
   - **Bottom player:** Persistent audio player with controls
4. **Interactivity** - `js/app.js` handles:
   - Audio playback and controls
   - Episode selection and "Now Playing" state
   - Pagination between episode pages
   - Skip forward/backward buttons
   - Progress bar and time display

### Multi-language Support
The UI language is set in `_data/podcast.js` and loads the appropriate translation file:
- Change `language: 'en'` to `'es'`, `'fr'`, `'it'`, `'pt'`, or `'de'`
- All UI text (buttons, labels, tooltips) updates automatically
- To add more languages, create a new JSON file in `_data/translations/`

### Subscription Links
Configure platform links in `_data/podcast.js`:
- Only links with URLs will be displayed
- Empty strings (`''`) automatically hide that platform
- RSS feed link is always shown (uses the feed URL from RSS)

---

## ✏️ Customization

### Change UI Language
Edit `_data/podcast.js`:
```javascript
language: 'es',  // Options: 'en', 'es', 'fr', 'it', 'pt', 'de'
```

### Add Subscription Links
Update the subscription links in `_data/podcast.js` with your podcast URLs:
```javascript
subscriptionLinks: {
  applePodcasts: 'https://podcasts.apple.com/podcast/id123456789',
  spotify: 'https://open.spotify.com/show/...',
  // ... etc
}
```

### Customize Styling
Edit `css/style.css` to change colors, fonts, or layout:
- **Primary background:** `#000`
- **Secondary background:** `#121212`
- **Accent color:** `#1db954` (Spotify green)
- **Borders:** `#282828`

### Modify Player Controls
Edit `js/app.js` to customize:
- Skip durations (currently 15s backward, 30s forward)
- Episodes per page (currently 20)
- Player behavior

### Add New Language
1. Create `_data/translations/[code].json` (e.g., `ja.json` for Japanese)
2. Copy the structure from `en.json` and translate all strings
3. Set `language: 'ja'` in `_data/podcast.js`

---

## 🚀 Deployment Options

The `_site/` directory contains your complete static website. Deploy to:

### Netlify (Recommended)
- Connect your GitHub repository
- Build command: `npm run build`
- Publish directory: `_site`
- Automatic deployments on git push

### Vercel
- Import your GitHub repository
- Build command: `npm run build`
- Output directory: `_site`

### GitHub Pages
```bash
npm run build
# Push _site/ contents to gh-pages branch
```

### Other Hosts
Any static hosting service works (AWS S3, CloudFlare Pages, etc.) - just upload the `_site/` folder.

---

## 🔧 Technologies Used

- **[Eleventy (11ty) v2.0.1](https://www.11ty.dev/)** - Static site generator
- **[xml2js](https://www.npmjs.com/package/xml2js)** - RSS/XML parsing
- **[node-fetch](https://www.npmjs.com/package/node-fetch)** - HTTP requests for RSS feed
- **Nunjucks** - Template engine
- **HTML5 Audio API** - Native audio playback
- **Vanilla JavaScript** - No frameworks, just clean JS
- **CSS Grid & Flexbox** - Modern responsive layout

---

## 📝 License

MIT

---

## 🆘 Troubleshooting

**Site not building?**
- Verify your RSS feed URL is correct and accessible
- Check that Node.js 14+ is installed: `node --version`

**Episodes not showing?**
- Ensure your RSS feed is valid XML
- Check browser console for JavaScript errors

**Player not working?**
- Verify episode audio URLs are accessible
- Check that audio files support HTML5 audio (MP3, M4A, etc.)

**Language not changing?**
- Verify the language code matches a file in `_data/translations/`
- Rebuild the site after changing config

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Add new language translations

---

## ⏰ Automatic Daily Updates

Keep your podcast website automatically updated with new episodes by setting up a daily rebuild schedule.

### Using Netlify Build Hooks (Recommended)

#### 1. Create a Build Hook in Netlify

1. Log in to your [Netlify dashboard](https://app.netlify.com)
2. Select your podcast site
3. Go to **Site settings** → **Build & deploy** → **Continuous deployment**
4. Scroll down to **Build hooks** section
5. Click **Add build hook**
6. Give it a name like "Daily Update"
7. Click **Save**
8. Copy the generated webhook URL (looks like `https://api.netlify.com/build_hooks/[unique-id]`)

#### 2. Schedule Daily Builds with GitHub Actions

In your GitHub repository, create a workflow file:

1. Create the directory structure: `.github/workflows/`
2. Create a file named `daily-update.yml` with this content:

```yaml
name: Daily Rebuild

on:
  schedule:
    # Run daily at 10:00 AM UTC (adjust to your timezone)
    # Format: minute hour day month weekday
    - cron: '0 10 * * *'
  workflow_dispatch:  # Allows manual triggering

jobs:
  trigger-netlify:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Netlify Build
        run: |
          curl -X POST -d {} https://api.netlify.com/build_hooks/YOUR_BUILD_HOOK_ID
```

3. Replace `YOUR_BUILD_HOOK_ID` with your actual build hook ID from step 1
4. Adjust the cron schedule to your preferred time:
   - `'0 10 * * *'` = 10:00 AM UTC daily
   - `'0 14 * * *'` = 2:00 PM UTC daily
   - `'30 6 * * *'` = 6:30 AM UTC daily
   - [Use crontab.guru](https://crontab.guru/) to generate your schedule

5. Commit and push this file to your repository

#### 3. Verify It's Working

- Go to your GitHub repository → **Actions** tab
- You'll see the "Daily Rebuild" workflow
- Click **Run workflow** to test it manually
- Check Netlify's **Deploys** page to confirm the build triggered

### Alternative: Using Zapier or IFTTT

If you prefer a no-code solution:

**With Zapier:**
1. Create a new Zap
2. Trigger: **Schedule by Zapier** → Set to daily at your preferred time
3. Action: **Webhooks by Zapier** → POST request to your Netlify build hook URL
4. Activate the Zap

**With IFTTT:**
1. Create a new Applet
2. If: **Date & Time** → Every day at [your time]
3. Then: **Webhooks** → Make a web request to your Netlify build hook URL (method: POST)
4. Turn on the Applet

### Alternative: Using EasyCron (Free Service)

1. Sign up at [EasyCron.com](https://www.easycron.com/) (free tier available)
2. Create a new cron job
3. Set URL to your Netlify build hook
4. Set schedule to daily at your preferred time
5. Save and enable

### How It Works

1. The scheduled job triggers the Netlify build hook at the specified time
2. Netlify automatically rebuilds your site
3. The build process fetches fresh data from your RSS feed
4. New episodes are automatically added to your site
5. The updated site is deployed (takes 1-2 minutes)

### Notes

- **Timezone:** Most services use UTC time. Convert your local time to UTC for scheduling
- **Build minutes:** Netlify's free tier includes 300 build minutes/month. Daily builds use ~30-60 minutes/month
- **Manual triggers:** You can always manually trigger a build from Netlify's dashboard or GitHub Actions
- **RSS cache:** Your site will show new episodes as soon as they appear in your RSS feed
