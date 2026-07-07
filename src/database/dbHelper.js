

import AsyncStorage from '@react-native-async-storage/async-storage';

//  INITIALIZATION GUARD
export const init_db = async () => {
  try {
    console.log("🗄️ AsyncStorage Database Initialized Successfully!");
    return true;
  } catch (error) {
    console.error("Database initialization failed:", error);
    return false;
  }
};

// TIMEZONE FIX: Hamesha accurate local Indian Date (YYYY-MM-DD)
export const getLocalDateString = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - (offset * 60 * 1000));
  return localDate.toISOString().split('T')[0];
};

//  UPDATED WITH SMART APPEND & DUPLICATE GUARD 
export const save_news = async (processedNews) => {
  try {
    const todayStr = getLocalDateString(); // Perfect local date allocation
    
    // 1. Puraani saved news uthao (agar pehle se save hai toh)
    const existingNewsJson = await AsyncStorage.getItem(`news_${todayStr}`);
    let oldNewsList = existingNewsJson ? JSON.parse(existingNewsJson) : [];
    
    // 2. Sirf unique news ko append karne ka logic (Title ke basis par duplicate check)
    let newlyAddedCount = 0;
    
    processedNews.forEach((newNews) => {
      // Check karo ki kya yeh title pehle se database mein hai?
      const isDuplicate = oldNewsList.some(
        (oldNews) => oldNews.title.trim().toLowerCase() === newNews.title.trim().toLowerCase()
      );
      
      // Agar duplicate nahi hai, toh purani list mein push kar do!
      if (!isDuplicate) {
        oldNewsList.push(newNews);
        newlyAddedCount++;
      }
    });

    console.log(`📝 Total News in list before: ${oldNewsList.length - newlyAddedCount} | Newly Added Unique Items: ${newlyAddedCount}`);

    // Score ke hisab se puri list ko sort karo taaki best news hamesha upar rahe
    oldNewsList.sort((a, b) => b.score - a.score);
    
    // 3. Ab final merged list ko dobara save karo (Ab yeh append karega, overwrite nahi!)
    await AsyncStorage.setItem(`news_${todayStr}`, JSON.stringify(oldNewsList));
    console.log(`📊 Current Total Saved News for Today (${todayStr}): ${oldNewsList.length}`);
    
    // 4. Dates ki master list update karo
    const existingDatesJson = await AsyncStorage.getItem('archive_dates');
    let datesList = existingDatesJson ? JSON.parse(existingDatesJson) : [];
    
    if (!datesList.includes(todayStr)) {
      datesList.push(todayStr);
      datesList.sort((a, b) => new Date(b) - new Date(a)); // Latest date hamesha top par
    }

    // EXTRA SMART DEVELOPER STRATEGY: 30-Days Auto-Cleanup
    if (datesList.length > 30) {
      console.log("🧹 Auto-cleanup engine triggered. Removing old history arrays...");
      const datesToKeep = datesList.slice(0, 30);
      const datesToDelete = datesList.slice(30);

      // Memory se un puraani dates ka actual news data delete karo
      for (const oldDate of datesToDelete) {
        await AsyncStorage.removeItem(`news_${oldDate}`);
      }
      
      datesList = datesToKeep;
    }

    await AsyncStorage.setItem('archive_dates', JSON.stringify(datesList));
    console.log(`💾 Successfully logged indices for date: ${todayStr}`);
  } catch (error) {
    console.error("Database save failed:", error); // Fixed 'print' to 'console.error'
  }
};

export const get_archive_dates = async (callback) => {
  try {
    const datesJson = await AsyncStorage.getItem('archive_dates');
    const datesList = datesJson ? JSON.parse(datesJson) : [];
    
    //  CRASH GUARD
    if (typeof callback === 'function') {
      callback(datesList);
    } else {
      console.log("⚠️ Warning: get_archive_dates callback is not a function");
    }
  } catch (error) {
    console.error("Failed to fetch archive master list:", error);
    if (typeof callback === 'function') callback([]);
  }
};

export const get_news_by_date = async (date, callback) => {
  try {
    const newsJson = await AsyncStorage.getItem(`news_${date}`);
    const parsedNews = newsJson ? JSON.parse(newsJson) : [];
    
    // CRASH GUARD
    if (typeof callback === 'function') {
      callback(parsedNews);
    } else {
      console.log("⚠️ Warning: get_news_by_date callback is not a function");
    }
  } catch (error) {
    console.error("Failed to fetch news index by date:", error);
    if (typeof callback === 'function') callback([]);
  }
};