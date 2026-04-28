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

function parseCSV(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());
  
  const menuItems = [];
  
  for (let i = 1; i < lines.length; i++) {
    const match = lines[i].match(/^([^,]+),([^,]+),(\d+),"([^"]+)"$/);
    if (match) {
      menuItems.push({
        category: match[1].trim(),
        item: match[2].trim(),
        price: parseInt(match[3]),
        description: match[4].trim()
      });
    }
  }
  
  return menuItems;
}

async function importMenuItems(venueId, csvPath) {
  console.log(`\n🚀 Starting import for venue: ${venueId}`);
  
  const menuItems = parseCSV(csvPath);
  console.log(`📄 Parsed ${menuItems.length} menu items from CSV`);
  
  const categories = [...new Set(menuItems.map(item => item.category))];
  console.log(`📁 Found ${categories.length} unique categories\n`);
  
  const categoryMap = new Map();
  
  for (let i = 0; i < categories.length; i++) {
    const categoryName = categories[i];
    
    const { data: existingCategory } = await supabase
      .from('categories')
      .select('id')
      .eq('venue_id', venueId)
      .eq('name', categoryName)
      .single();
    
    if (existingCategory) {
      categoryMap.set(categoryName, existingCategory.id);
      console.log(`   ℹ️  Using existing category: ${categoryName}`);
    } else {
      const { data: newCategory, error } = await supabase
        .from('categories')
        .insert({
          venue_id: venueId,
          name: categoryName,
          display_order: i
        })
        .select('id')
        .single();
      
      if (error) {
        console.error(`   ❌ Error creating category ${categoryName}:`, error);
        throw error;
      }
      
      categoryMap.set(categoryName, newCategory.id);
      console.log(`   ✅ Created category: ${categoryName}`);
    }
  }
  
  console.log('\n📦 Importing menu items...\n');
  
  let successCount = 0;
  let errorCount = 0;
  
  for (const item of menuItems) {
    const categoryId = categoryMap.get(item.category);
    
    const { error } = await supabase
      .from('menu_items')
      .insert({
        venue_id: venueId,
        category_id: categoryId,
        name: item.item,
        description: item.description,
        price: item.price,
        sold_out: false,
        popular: false,
        display_order: 0
      });
    
    if (error) {
      console.error(`   ❌ Error inserting ${item.item}:`, error.message);
      errorCount++;
    } else {
      console.log(`   ✓ ${item.item.padEnd(30)} (${item.category.padEnd(25)}) - ₱${item.price}`);
      successCount++;
    }
  }
  
  console.log('\n' + '='.repeat(70));
  console.log('📊 IMPORT SUMMARY');
  console.log('='.repeat(70));
  console.log(`Total items:              ${menuItems.length}`);
  console.log(`✅ Successful:            ${successCount}`);
  console.log(`❌ Failed:                ${errorCount}`);
  console.log(`📁 Categories used:       ${categories.length}`);
  console.log('='.repeat(70) + '\n');
}

const venueId = process.argv[2];
const csvPath = process.argv[3] || join(__dirname, '../menu_data.csv');

if (!venueId) {
  console.error('\n❌ Usage: node scripts/import-menu-items.mjs <venue-id> [csv-path]');
  console.error('   Example: node scripts/import-menu-items.mjs 123e4567-e89b-12d3-a456-426614174000\n');
  process.exit(1);
}

importMenuItems(venueId, csvPath)
  .then(() => {
    console.log('✅ Import completed successfully!\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Import failed:', error.message);
    process.exit(1);
  });
