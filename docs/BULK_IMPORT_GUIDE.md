# Bulk Import Menu Items Guide

## Overview

The bulk import feature allows you to quickly add multiple menu items at once using a CSV or XLSX file. Categories will be automatically created if they don't already exist.

## Features

- ✅ Import multiple menu items from CSV or XLSX files
- ✅ Automatic category creation
- ✅ Support for optional fields (allergens, nutritional info)
- ✅ Validation and error reporting
- ✅ Template download for easy formatting

## How to Use

### Step 1: Access Bulk Import

1. Navigate to your venue's dashboard
2. Click the **"Bulk Import"** button in the menu items section

### Step 2: Download Template

1. Click **"Download CSV Template"** to get a pre-formatted file
2. The template includes example items and all required columns

### Step 3: Prepare Your File

#### Required Columns:
- **Category**: The category name (will be created if it doesn't exist)
- **Item Name**: The name of the menu item
- **Description**: A brief description of the item
- **Price**: The price as a number (e.g., 3.50)

#### Optional Columns:
- **Allergens**: Comma-separated list of allergens (e.g., "Wheat, Dairy")
- **Nutritional Info**: Any nutritional information (e.g., "150 calories")

#### Example Format:

```csv
Category,Item Name,Description,Price,Allergens (Optional),Nutritional Info (Optional)
Coffee,Espresso,Rich and bold espresso shot,3.50,,
Coffee,Cappuccino,Espresso with steamed milk and foam,4.50,Milk,150 calories
Tea,Green Tea,Refreshing green tea,3.00,,
Pastries,Croissant,Buttery and flaky croissant,3.50,"Wheat, Dairy",280 calories
```

### Step 4: Upload and Import

1. Click **"Choose File"** and select your CSV or XLSX file
2. Review the file name to ensure it's correct
3. Click **"Import Items"** to start the import process
4. Wait for the success message

## File Format Requirements

### CSV Files
- Must use comma (`,`) as delimiter
- First row must contain column headers
- Text with commas should be enclosed in quotes
- UTF-8 encoding recommended

### XLSX Files
- Standard Excel format (.xlsx)
- First sheet will be used
- First row must contain column headers

## Important Notes

### Category Handling
- Categories are matched by name (case-insensitive)
- If a category doesn't exist on the current page, it will be created automatically
- New categories will be added at the end of the category list
- Categories are page-specific (if you have multiple menu pages)

### Price Format
- Must be a valid number
- Can include decimals (e.g., 3.50, 10.00)
- Do not include currency symbols

### Data Validation
- Empty rows are skipped
- Invalid prices will cause an error
- Missing required fields will cause an error
- The import will stop if any error is encountered

## Common Issues and Solutions

### Issue: "Invalid price on line X"
**Solution**: Ensure all prices are valid numbers without currency symbols.

### Issue: "No valid items found in file"
**Solution**: Check that your file has the correct format with headers in the first row and data in subsequent rows.

### Issue: "Failed to import items"
**Solution**: 
- Verify your file format matches the template
- Check for special characters or encoding issues
- Ensure all required columns are present

## Tips for Success

1. **Start Small**: Test with a few items first before importing your entire menu
2. **Use the Template**: Download and modify the provided template to ensure correct formatting
3. **Check Your Data**: Review prices and descriptions for accuracy before importing
4. **Backup First**: Consider exporting your current menu before doing a large import
5. **Category Names**: Use consistent category names to avoid creating duplicates

## Example Workflow

1. Download the CSV template
2. Open it in Excel, Google Sheets, or any spreadsheet application
3. Replace the example data with your menu items
4. Save as CSV or XLSX
5. Upload and import through the dashboard
6. Verify the imported items in your menu

## Support

If you encounter issues not covered in this guide, please check:
- File encoding (should be UTF-8)
- Column headers match exactly
- No extra commas or special characters
- Price values are numeric

## Technical Details

### Supported File Types
- `.csv` - Comma-separated values
- `.xlsx` - Microsoft Excel format

### Import Process
1. File is parsed and validated
2. Categories are checked/created
3. Items are created with unique IDs
4. Display order is automatically assigned
5. All items are marked as available (not sold out)

### Database Fields Populated
- **id**: Auto-generated UUID
- **name**: From "Item Name" column
- **description**: From "Description" column
- **price**: From "Price" column
- **categoryId**: Matched or newly created category
- **soldOut**: Default false
- **popular**: Default false
- **allergens**: From "Allergens" column (optional)
- **nutritionalInfo**: From "Nutritional Info" column (optional)
- **displayOrder**: Auto-assigned based on import order
