import json
import pandas as pd
import os
import re

# Paths
CATALOG_DIR = r"e:\Projects\E-com\Baapstore_Catalog"
JSON_PATH = os.path.join(CATALOG_DIR, 'extracted_products.json')
EXCEL_PATH = os.path.join(CATALOG_DIR, 'Baapstore_Catalog_Full.xlsx')
CSV_PATH = os.path.join(CATALOG_DIR, 'Baapstore_Catalog_Full.csv')

# Load json data
with open(JSON_PATH, 'r', encoding='utf-8') as f:
    data = json.load(f)

kitchen_list = data.get('kitchen_products', [])
electronics_list = data.get('electronics_products', [])
home_list = data.get('home_products', [])

# Combine all unique products
all_products_map = {}
for p in kitchen_list + electronics_list + home_list:
    sku = p['sku']
    if sku not in all_products_map:
        all_products_map[sku] = p

df_kitchen = pd.DataFrame(kitchen_list)
df_electronics = pd.DataFrame(electronics_list)
df_home = pd.DataFrame(home_list)
df_all = pd.DataFrame(list(all_products_map.values()))

# Create Excel with multiple sheets
with pd.ExcelWriter(EXCEL_PATH, engine='openpyxl') as writer:
    df_all.to_excel(writer, sheet_name='All Extracted Products', index=False)
    df_kitchen.to_excel(writer, sheet_name='Kitchen & Dining', index=False)
    df_electronics.to_excel(writer, sheet_name='Electronics', index=False)
    df_home.to_excel(writer, sheet_name='Home & Decor', index=False)

df_all.to_csv(CSV_PATH, index=False, encoding='utf-8-sig')

print(f"Excel file created: {EXCEL_PATH}")
print(f"CSV file created: {CSV_PATH}")

# Now generate Shopify Product Import CSV for Tinyexports (Batch 1 + Eco curated selection)
SHOPIFY_CSV_PATH = r"e:\Projects\E-com\data\shopify-products.csv"

# Load Tinyexports native product catalog
with open(r"e:\Projects\E-com\data\products.json", "r", encoding="utf-8") as f:
    native_catalog = json.load(f)

shopify_rows = []

# Standard Shopify CSV Headers
# Handle, Title, Body (HTML), Vendor, Standard Product Category, Custom Product Category, Type, Tags, Published, Option1 Name, Option1 Value, Option2 Name, Option2 Value, Option3 Name, Option3 Value, Variant SKU, Variant Grams, Variant Inventory Tracker, Variant Inventory Qty, Variant Inventory Policy, Variant Fulfillment Service, Variant Price, Variant Compare At Price, Variant Requires Shipping, Variant Taxable, Variant Barcode, Image Src, Image Position, Image Alt Text, Gift Card, SEO Title, SEO Description, Google Shopping / Google Product Category, Google Shopping / Gender, Google Shopping / Age Group, Google Shopping / MPN, Google Shopping / AdWords Grouping, Google Shopping / AdWords Labels, Google Shopping / Condition, Google Shopping / Custom Product, Google Shopping / Custom Label 0, Google Shopping / Custom Label 1, Google Shopping / Custom Label 2, Google Shopping / Custom Label 3, Google Shopping / Custom Label 4, Variant Image, Variant Weight Unit, Variant Tax Code, Cost per item, Status

for item in native_catalog['products']:
    # Only Batch 1 or in-stock active non-excluded items
    if item['id'] == 6: # Wireless Charger excluded due to BIS
        continue
        
    handle = item['slug']
    title = item['name']
    body_html = f"<p>{item['description']}</p><ul>" + "".join([f"<li>{feat}</li>" for feat in item.get('features', [])]) + "</ul>"
    vendor = "Tinyexports"
    prod_type = item['category'].capitalize()
    tags = f"Eco-Friendly, Made in India, {item['category']}, Sustainable"
    published = "TRUE"
    sku = f"TE-SKU-00{item['id']}"
    
    # Weight parsing
    w_str = item.get('weight', '200g')
    w_num = re.findall(r'\d+\.?\d*', w_str)
    grams = int(float(w_num[0]) * 1000) if 'kg' in w_str.lower() else int(float(w_num[0])) if w_num else 200
    
    price = item['price']
    compare_at_price = item['originalPrice']
    
    shopify_rows.append({
        "Handle": handle,
        "Title": title,
        "Body (HTML)": body_html,
        "Vendor": vendor,
        "Product Category": prod_type,
        "Type": prod_type,
        "Tags": tags,
        "Published": published,
        "Option1 Name": "Title",
        "Option1 Value": "Default Title",
        "Option2 Name": "",
        "Option2 Value": "",
        "Option3 Name": "",
        "Option3 Value": "",
        "Variant SKU": sku,
        "Variant Grams": grams,
        "Variant Inventory Tracker": "shopify",
        "Variant Inventory Qty": 50,
        "Variant Inventory Policy": "deny",
        "Variant Fulfillment Service": "manual",
        "Variant Price": price,
        "Variant Compare At Price": compare_at_price,
        "Variant Requires Shipping": "TRUE",
        "Variant Taxable": "TRUE",
        "Variant Barcode": "",
        "Image Src": f"https://tinyexports.in/{item['image']}",
        "Image Position": 1,
        "Image Alt Text": title,
        "Gift Card": "FALSE",
        "SEO Title": title,
        "SEO Description": item['description'][:160],
        "Variant Weight Unit": "g",
        "Cost per item": round(price * 0.35, 2), # estimated COGS
        "Status": "active"
    })

df_shopify = pd.DataFrame(shopify_rows)
df_shopify.to_csv(SHOPIFY_CSV_PATH, index=False, encoding='utf-8-sig')
print(f"Shopify CSV created: {SHOPIFY_CSV_PATH}")

