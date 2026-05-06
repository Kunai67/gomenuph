import { createClient } from '@supabase/supabase-js';
import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) {
    return;
  }
  
  const content = readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    
    const match = trimmed.match(/^([^=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      let value = match[2].trim();
      
      if ((value.startsWith('"') && value.endsWith('"')) || 
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  }
}

const projectRoot = join(__dirname, '..');
loadEnvFile(join(projectRoot, '.env.local'));
loadEnvFile(join(projectRoot, '.env'));

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing required environment variables:');
  console.error('   - NEXT_PUBLIC_SUPABASE_URL');
  console.error('   - SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateDailyData(date, dayOfWeek, itemIds, categoryIds) {
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const baseViews = isWeekend ? getRandomInt(200, 350) : getRandomInt(150, 300);
  
  const menuViews = baseViews + getRandomInt(-50, 100);
  const uniqueVisitors = Math.floor(menuViews * getRandomInt(60, 85) / 100);
  
  const mobilePercent = getRandomInt(70, 85) / 100;
  const desktopPercent = getRandomInt(10, 20) / 100;
  const tabletPercent = 1 - mobilePercent - desktopPercent;
  
  const deviceBreakdown = {
    mobile: Math.floor(menuViews * mobilePercent),
    desktop: Math.floor(menuViews * desktopPercent),
    tablet: Math.floor(menuViews * tabletPercent),
  };
  
  const itemClicks = {};
  const totalClicks = Math.floor(menuViews * getRandomInt(40, 70) / 100);
  
  let remainingClicks = totalClicks;
  itemIds.forEach((itemId, index) => {
    if (index === itemIds.length - 1) {
      itemClicks[itemId] = Math.max(0, remainingClicks);
    } else {
      const clickWeight = Math.pow(0.7, index);
      const clicks = Math.floor(totalClicks * clickWeight * getRandomInt(80, 120) / 100);
      itemClicks[itemId] = Math.max(0, Math.min(clicks, remainingClicks));
      remainingClicks -= itemClicks[itemId];
    }
  });
  
  const categoryViews = {};
  let remainingViews = menuViews;
  categoryIds.forEach((catId, index) => {
    if (index === categoryIds.length - 1) {
      categoryViews[catId] = Math.max(0, remainingViews);
    } else {
      const views = Math.floor(menuViews * getRandomInt(15, 30) / 100);
      categoryViews[catId] = Math.max(0, Math.min(views, remainingViews));
      remainingViews -= categoryViews[catId];
    }
  });
  
  return {
    date: date.toISOString().split('T')[0],
    menuViews,
    uniqueVisitors,
    itemClicks,
    categoryViews,
    deviceBreakdown,
  };
}

function generateHourlyData(date, totalViews) {
  const hourlyData = [];
  const dateStr = date.toISOString().split('T')[0];
  
  const peakHours = [11, 12, 13, 18, 19, 20];
  const lowHours = [0, 1, 2, 3, 4, 5];
  
  let remainingViews = totalViews;
  
  for (let hour = 0; hour < 24; hour++) {
    let views;
    
    if (hour === 23) {
      views = Math.max(0, remainingViews);
    } else {
      let basePercent;
      if (peakHours.includes(hour)) {
        basePercent = getRandomInt(8, 12) / 100;
      } else if (lowHours.includes(hour)) {
        basePercent = getRandomInt(0, 2) / 100;
      } else {
        basePercent = getRandomInt(3, 6) / 100;
      }
      
      views = Math.floor(totalViews * basePercent);
      views = Math.min(views, remainingViews);
      remainingViews -= views;
    }
    
    hourlyData.push({
      date: dateStr,
      hour,
      views,
    });
  }
  
  return hourlyData;
}

async function seedAnalytics(venueId, days = 60) {
  console.log(`\n🚀 Starting analytics seed for venue: ${venueId}`);
  console.log(`📅 Generating ${days} days of data...\n`);
  
  const { data: menuItems, error: itemsError } = await supabase
    .from('menu_items')
    .select('id')
    .eq('venue_id', venueId)
    .order('created_at', { ascending: true });
  
  if (itemsError || !menuItems || menuItems.length === 0) {
    console.error('❌ Error fetching menu items or no items found:', itemsError?.message || 'Empty result');
    console.error('   Please ensure the venue has menu items before seeding analytics.');
    process.exit(1);
  }
  
  const { data: categories, error: categoriesError } = await supabase
    .from('categories')
    .select('id')
    .eq('venue_id', venueId)
    .order('created_at', { ascending: true });
  
  if (categoriesError || !categories || categories.length === 0) {
    console.error('❌ Error fetching categories or no categories found:', categoriesError?.message || 'Empty result');
    console.error('   Please ensure the venue has categories before seeding analytics.');
    process.exit(1);
  }
  
  const itemIds = menuItems.map(item => item.id);
  const categoryIds = categories.map(cat => cat.id);
  
  console.log(`📊 Found ${itemIds.length} menu items and ${categoryIds.length} categories\n`);
  
  const endDate = new Date();
  endDate.setHours(0, 0, 0, 0);
  
  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate() - days + 1);
  
  let successCount = 0;
  let errorCount = 0;
  
  const currentDate = new Date(startDate);
  
  while (currentDate <= endDate) {
    const dayOfWeek = currentDate.getDay();
    const dailyData = generateDailyData(currentDate, dayOfWeek, itemIds, categoryIds);
    
    const { error: analyticsError } = await supabase
      .from('analytics')
      .upsert({
        venue_id: venueId,
        date: dailyData.date,
        menu_views: dailyData.menuViews,
        unique_visitors: dailyData.uniqueVisitors,
        item_clicks: dailyData.itemClicks,
        category_views: dailyData.categoryViews,
        device_breakdown: dailyData.deviceBreakdown,
      }, {
        onConflict: 'venue_id,date'
      });
    
    if (analyticsError) {
      console.error(`❌ Error inserting analytics for ${dailyData.date}:`, analyticsError.message);
      errorCount++;
    } else {
      console.log(`   ✓ ${dailyData.date} | Views: ${dailyData.menuViews.toString().padStart(3)} | Visitors: ${dailyData.uniqueVisitors.toString().padStart(3)} | Clicks: ${Object.values(dailyData.itemClicks).reduce((a, b) => a + b, 0).toString().padStart(3)}`);
      successCount++;
    }
    
    const hourlyData = generateHourlyData(currentDate, dailyData.menuViews);
    
    for (const hourData of hourlyData) {
      const { error: hourlyError } = await supabase
        .from('analytics_hourly')
        .upsert({
          venue_id: venueId,
          date: hourData.date,
          hour: hourData.hour,
          views: hourData.views,
        }, {
          onConflict: 'venue_id,date,hour'
        });
      
      if (hourlyError) {
        console.error(`      ⚠️  Error hourly ${hourData.date} ${hourData.hour}:00:`, hourlyError.message);
      }
    }
    
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  console.log('\n' + '='.repeat(70));
  console.log('📊 SEED SUMMARY');
  console.log('='.repeat(70));
  console.log(`Date range:      ${startDate.toISOString().split('T')[0]} to ${endDate.toISOString().split('T')[0]}`);
  console.log(`Total days:      ${days}`);
  console.log(`✅ Successful:   ${successCount}`);
  console.log(`❌ Failed:       ${errorCount}`);
  console.log(`📦 Menu items:   ${itemIds.length}`);
  console.log(`📁 Categories:    ${categoryIds.length}`);
  console.log('='.repeat(70) + '\n');
}

const venueId = process.argv[2];
const days = parseInt(process.argv[3]) || 60;

if (!venueId) {
  console.error('\n❌ Usage: node scripts/seed-analytics.mjs <venue-id> [days]');
  console.error('   Example: node scripts/seed-analytics.mjs 123e4567-e89b-12d3-a456-426614174000 60\n');
  process.exit(1);
}

if (days < 1 || days > 365) {
  console.error('❌ Days must be between 1 and 365');
  process.exit(1);
}

seedAnalytics(venueId, days)
  .then(() => {
    console.log('✅ Analytics seed completed successfully!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Seed failed:', error.message);
    process.exit(1);
  });
