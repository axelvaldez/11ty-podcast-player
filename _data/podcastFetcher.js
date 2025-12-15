const fetch = require('node-fetch');
const xml2js = require('xml2js');

module.exports = async function(rssFeedUrl) {
  try {
    const response = await fetch(rssFeedUrl);
    const xmlData = await response.text();
    
    const parser = new xml2js.Parser({
      explicitArray: false,
      mergeAttrs: true
    });
    
    const result = await parser.parseStringPromise(xmlData);
    const channel = result.rss.channel;
    
    // Extract show information
    const showInfo = {
      title: channel.title || 'Podcast',
      description: channel.description || '',
      image: channel.image?.url || channel['itunes:image']?.href || '',
      link: channel.link || '',
      author: channel['itunes:author'] || channel.author || '',
      language: channel.language || 'en'
    };
    
    // Extract episodes
    const items = Array.isArray(channel.item) ? channel.item : [channel.item];
    const episodes = items.map((item, index) => {
      // Get enclosure (audio file)
      const enclosure = item.enclosure || {};
      
      return {
        title: item.title || `Episode ${index + 1}`,
        description: item.description || item['itunes:summary'] || '',
        pubDate: item.pubDate || '',
        duration: item['itunes:duration'] || '',
        audioUrl: enclosure.url || '',
        audioType: enclosure.type || 'audio/mpeg',
        audioLength: enclosure.length || '',
        link: item.link || '',
        guid: item.guid?._ || item.guid || `episode-${index}`,
        image: item['itunes:image']?.href || showInfo.image,
        // Create a slug for the episode page URL
        slug: (item.title || `episode-${index}`)
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .substring(0, 100)
      };
    });
    
    return {
      show: showInfo,
      episodes: episodes
    };
  } catch (error) {
    console.error('Error fetching podcast feed:', error);
    
    // Return placeholder data if feed fails
    return {
      show: {
        title: 'My Podcast',
        description: 'Configure your RSS feed URL in _data/podcast.js',
        image: '',
        link: '',
        author: '',
        language: 'en'
      },
      episodes: []
    };
  }
};
