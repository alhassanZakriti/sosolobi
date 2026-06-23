# SosoLobi Menu Categories

## New Category Structure

When adding menu items through the dashboard, use these category values:

### Available Categories:
1. **soupes** - Soups / Soupes / الشوربة
2. **sandwichs** - Sandwiches / Sandwichs / السندويشات
3. **plats-riz** - White Rice Plates / Plats de Riz Blanc / أطباق الأرز الأبيض
4. **nasi** - Nasi (Rice) / Nasi (Riz) / ناسي (الأرز)
5. **bami** - Bami (Noodles) / Bami (Nouilles) / بامي (النودلز)
6. **mix** - Mix Plates / Plats Mixtes / الأطباق المختلطة
7. **extras** - Extras / Extras / إضافات
8. **boissons** - Drinks / Boissons / المشروبات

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
- **Soups**: Saoto, Saoto with rice
- **Sandwiches**: Chicken curry sandwich, Chicken ketjap sandwich, Menu sandwiches (with fries + drink)
- **White Rice Plates**: White rice vegetarian, White rice with curry chicken fillet
- **Nasi**: Nasi vegetarian, Nasi chicken pieces, Nasi chicken fillet
- **Bami**: Bami vegetarian, Bami chicken pieces, Bami beef
- **Mix**: Bami + Nasi chicken, Nasi mix (chicken & beef)
- **Extras**: NASI portion, BAMI portion, Boiled egg, Cucumber, Sauces
- **Drinks**: Coca-Cola, Sidi Ali, Tropical, Poms

## Important Notes:
- The database is currently empty (all previous items were deleted)
- Category names are case-sensitive (use lowercase: "soupes", not "Soupes")
- All menu items will appear in all 4 languages (EN/FR/NL/AR)
- The category tabs will automatically filter items by category
