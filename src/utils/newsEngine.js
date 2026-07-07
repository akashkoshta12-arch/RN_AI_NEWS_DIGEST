


import { summarize, rank_news, generate_thought } from './groqEngine';
import { save_news, get_archive_dates } from '../database/dbHelper';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchAndProcessNews = async (setThought, setNewsData, setArchiveDates) => {
  try {
    generate_thought().then(res => { if(res) setThought(res); }).catch(() => {});

    console.log("🌐 Triggering API aggregation pipelines with Smart AI-Tech Query...");
    let rawFeeds = [];

    // --- Google News RSS (UPDATED WITH SMART MULTI-TOPIC AI TECH QUERY) ---
    try {
      //  AI + Mobiles + Gadgets + Space Tech ko ek saath target karne wali query
      const searchQuery = encodeURIComponent('(artificial intelligence OR AI) AND (mobile OR smartphone OR gadget OR space OR nasa OR apple OR google OR hardware)');
      
      const webResponse = await fetch(
        `https://news.google.com/rss/search?q=${searchQuery}&hl=en-IN&gl=IN&ceid=IN:en&t=` + Date.now(),
        {
          headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
          }
        }
      );
      const webText = await webResponse.text();
      
      const items = webText.match(/<item>([\s\S]*?)<\/item>/g) || [];
      
      for(let i = 0; i < Math.min(items.length, 6); i++) { // 6 items uthayenge taaki data thoda aur badhe
        const itemText = items[i];
        const titleMatch = itemText.match(/<title>([\s\S]*?)<\/title>/);
        const linkMatch = itemText.match(/<link>([\s\S]*?)<\/link>/);
        
        if (titleMatch) {
          const cleanTitle = titleMatch[1].replace(/<\/?title>/g, '').trim();
          const cleanLink = linkMatch ? linkMatch[1].replace(/<\/?link>/g, '').trim() : "https://news.google.com";
          
          rawFeeds.push({ 
            title: cleanTitle, 
            content: `Latest cutting-edge tech breakthrough covering AI, gadgets, devices, or aerospace developments: ${cleanTitle}`, 
            source: "Web", 
            link: cleanLink 
          });
        }
      }
    } catch (e) { console.log("Web news failure:", e); }

    // --- GitHub Repos ---
    try {
      const githubResponse = await fetch("https://api.github.com/search/repositories?q=topic:llm+topic:ai&sort=stars&order=desc&t=" + Date.now());
      const githubJson = await githubResponse.json();
      const repos = githubJson && githubJson.items ? githubJson.items : [];
      
      for(let i = 0; i < Math.min(repos.length, 5); i++) {
        rawFeeds.push({
          title: repos[i].name,
          content: repos[i].description || "Advanced automation open-source software toolkit repository.",
          source: "GitHub",
          link: repos[i].html_url
        });
      }
    } catch (e) { console.log("GitHub failure:", e); }

    // --- arXiv Papers ---
    try {
      const arxivResponse = await fetch("https://rss.arxiv.org/rss/cs.AI?t=" + Date.now());
      const arxivText = await arxivResponse.text();
      const paperTitles = arxivText.match(/<title>([\s\S]*?)<\/title>/g) || [];
      const paperIds = arxivText.match(/<link>([\s\S]*?)<\/link>/g) || [];

      let count = 0;
      for(let i = 0; i < paperTitles.length; i++) {
        let cleanTitle = paperTitles[i].replace(/<\/?[^>]+(>|$)/g, "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/\s+/g, ' ').trim();
        let cleanLink = paperIds[i] ? paperIds[i].replace(/<\/?[^>]+(>|$)/g, "").trim() : "https://arxiv.org";
        
        if (cleanTitle && cleanTitle.toLowerCase() !== "arxiv" && count < 5) {
          rawFeeds.push({ title: cleanTitle, content: "State-of-the-art academic publication.", source: "arXiv", link: cleanLink });
          count++;
        }
      }
    } catch (e) { console.log("arXiv failure:", e); }

    if (!rawFeeds || rawFeeds.length === 0) {
      setNewsData([]);
      return;
    }

    console.log(`📊 Total aggregated items: ${rawFeeds.length}. Booting Safe Batch Processing...`);
    const categoryMap = { "GitHub": "Tools", "arXiv": "Research", "Web": "News" };
    let processedNews = [];

    // SAFE CONTROLLED BATCH: 2 items at a time
    const BATCH_SIZE = 2; 
    
    for (let i = 0; i < rawFeeds.length; i += BATCH_SIZE) {
      const batchItems = rawFeeds.slice(i, i + BATCH_SIZE);

      const batchPromises = batchItems.map(async (item) => {
        const [summaryText, scoreRating] = await Promise.all([
          summarize(item.title + " - " + item.content),
          rank_news(item.title)
        ]);

        return {
          title: item.title || "AI Tech Update",
          content: summaryText,
          source: item.source || "Web",
          link: item.link || "https://news.google.com",
          category: categoryMap[item.source] || "General",
          score: scoreRating
        };
      });

      const batchResults = await Promise.all(batchPromises);
      processedNews.push(...batchResults);

      if (i + BATCH_SIZE < rawFeeds.length) {
        await sleep(500); // 500ms delay to respect rate limits
      }
    }

    processedNews.sort((a, b) => b.score - a.score);

    await save_news(processedNews);
    setNewsData(processedNews);
    await get_archive_dates((dates) => setArchiveDates(dates));

    console.log("🎯 Safe Controlled Engine Finished Successfully!");

  } catch (err) {
    console.error("Core news processor crashed:", err);
  }
};