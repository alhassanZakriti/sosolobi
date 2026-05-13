# SosoLobi Menu Categories

## New Category Structure

When adding menu items through the dashboard, use these category values:

### Available Categories:
1. **soupes** - Soups / Soupes / الشوربة
2. **sandwichs** - Sandwiches / Sandwichs / السندويشات
3. **nasi** - Nasi (Rice) / Nasi (Riz) / ناسي (الأرز)
4. **bami** - Bami (Noodles) / Bami (Nouilles) / بامي (النودلز)
5. **extras** - Extras / Extras / إضافات
6. **boissons** - Drinks / Boissons / المشروبات

## How to Add Menu Items

1. Go to: `http://localhost:3000/[locale]/dashboard/menu`
   - Replace `[locale]` with: `en`, `fr`, `nl`, or `ar`

2. Click "Add New Item" button

3. Fill in the form:
   - **Name**: Name of the dish
   - **Description**: Brief description
   - **Price**: Price in MAD
   - **Category**: Select one of the categories above
   - **Image URL**: URL to dish image
   - **Badge** (optional): "Végétarien" or "100+ commandés"
   - **Available**: Check if dish is available

4. Click "Save" to add the item

## Example Categories:
- **Soups**: Tomato soup, Peanut soup, Chicken soup
- **Sandwiches**: Club sandwich, Chicken sandwich, Veggie sandwich  
- **Nasi**: Nasi goreng, Nasi special, Nasi with chicken
- **Bami**: Bami goreng, Bami special, Bami with beef
- **Extras**: French fries, Salad, Plantain
- **Drinks**: Coca-Cola, Sprite, Juice, Water

## Important Notes:
- The database is currently empty (all previous items were deleted)
- Category names are case-sensitive (use lowercase: "soupes", not "Soupes")
- All menu items will appear in all 4 languages (EN/FR/NL/AR)
- The category tabs will automatically filter items by category
