
export default function formatNewsForEmail(newsData, thought) {
  if (!newsData || newsData.length === 0) return "No news bulletins available for today.";

  const todayStr = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  let bodyText = `🧠 AI DAILY DIGEST\n`;
  bodyText += `${todayStr}\n`;
  bodyText += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  
  bodyText += `💡 THOUGHT OF THE DAY\n`;
  bodyText += `"${thought}"\n\n`;
  bodyText += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  
  bodyText += `🔥 LATEST AI BULLETINS:\n\n`;
  
  newsData.forEach((item, index) => {
    bodyText += `▶️ ${index + 1}. ${item.title.toUpperCase()}\n`;
    bodyText += `📊 Rating: ${item.score}/10  |  🏷️ Category: ${item.category}\n\n`;
    bodyText += `👉 ${item.content}\n\n`;
    
    // SOURCE & CLEAN LINK BREAK
    bodyText += `🌐 Source: ${item.source}\n`;
    bodyText += `📱 Read Full Article in AI News Digest App\n`;
    bodyText += `──────────────────────────────────────\n\n`;
  });

  bodyText += `🤖 Generated dynamically by your AI News Engine.\n`;
  bodyText += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;

  return bodyText;
}
