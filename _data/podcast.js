const fetchPodcastFeed = require('./podcastFetcher');

// Configure your podcast RSS feed URL and subscription links here
const config = {
  rssFeedUrl: 'https://anchor.fm/s/79b2970/podcast/rss',
  
  // UI Language: 'en' (English), 'es' (Español), 'fr' (Français), 'it' (Italiano), 'pt' (Português), 'de' (Deutsch)
  language: 'es',
  
  // Podcast subscription links (will only show if provided)
  subscriptionLinks: {
    applePodcasts: 'https://podcasts.apple.com/us/podcast/rancheros-tiernos-con-la-salsa-aparte/id1457083709',
    spotify: 'https://open.spotify.com/show/5Sj3ISRvkTbm1p7y8DY9zj',
    googlePodcasts: '',
    overcast: '',
    pocketCasts: ''
  }
};

module.exports = async function() {
  const podcastData = await fetchPodcastFeed(config.rssFeedUrl);
  
  // Load translations
  const translations = require(`./translations/${config.language}.json`);
  
  // Add subscription links and translations to show info
  podcastData.show.subscriptionLinks = config.subscriptionLinks;
  podcastData.translations = translations;
  
  return podcastData;
};
