import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing required environment variables:');
  console.error('- NEXT_PUBLIC_SUPABASE_URL');
  console.error('- SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

interface MenuItem {
  category: string;
  item: string;
  price: number;
  description: string;
}

function parseCSV(filePath: string): MenuItem[] {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(line => line.trim());
  
  const menuItems: MenuItem[] = [];
  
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

async function importMenuItems(venueId: string, csvPath: string) {
  console.log(`Starting import for venue: ${venueId}`);
  
  const menuItems = parseCSV(csvPath);
  console.log(`Parsed ${menuItems.length} menu items from CSV`);
  
  const categories = [...new Set(menuItems.map(item => item.category))];
  console.log(`Found ${categories.length} unique categories`);
  
  const categoryMap = new Map<string, string>();
  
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
      console.log(`Using existing category: ${categoryName}`);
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
        console.error(`Error creating category ${categoryName}:`, error);
        throw error;
      }
      
      categoryMap.set(categoryName, newCategory.id);
      console.log(`Created category: ${categoryName}`);
    }
  }
  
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
      console.error(`Error inserting ${item.item}:`, error);
      errorCount++;
    } else {
      console.log(`✓ Imported: ${item.item} (${item.category}) - ₱${item.price}`);
      successCount++;
    }
  }
  
  console.log('\n=== Import Summary ===');
  console.log(`Total items: ${menuItems.length}`);
  console.log(`Successful: ${successCount}`);
  console.log(`Failed: ${errorCount}`);
  console.log(`Categories created/used: ${categories.length}`);
}

const venueId = process.argv[2];
const csvPath = process.argv[3] || path.join(__dirname, '../menu_data.csv');

if (!venueId) {
  console.error('Usage: ts-node import-menu-items.ts <venue-id> [csv-path]');
  console.error('Example: ts-node import-menu-items.ts 123e4567-e89b-12d3-a456-426614174000');
  process.exit(1);
}

importMenuItems(venueId, csvPath)
  .then(() => {
    console.log('\n✅ Import completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Import failed:', error);
    process.exit(1);
  });
