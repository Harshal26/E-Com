import pdfplumber
import os
import re
import json
import sys
from collections import Counter

# Fix encoding for Windows console
sys.stdout.reconfigure(encoding='utf-8')

CATALOG_DIR = r"e:\Projects\E-com\Baapstore_Catalog"

pdf_files = sorted(
    [f for f in os.listdir(CATALOG_DIR) if f.endswith('.pdf')],
    key=lambda x: int(re.search(r'(\d+)_', x).group(1)) if re.search(r'(\d+)_', x) else 0
)

all_products = []
category_counter = Counter()

KITCHEN_KEYWORDS = [
    'kitchen', 'cooking', 'utensil', 'cookware', 'pan', 'pot', 'kadhai', 'tawa',
    'pressure cooker', 'mixer', 'grinder', 'blender', 'juicer', 'chopper',
    'container', 'lunch box', 'tiffin', 'bottle', 'flask', 'thermos',
    'plate', 'bowl', 'glass', 'mug', 'cup', 'cutlery', 'spoon', 'fork',
    'knife', 'peeler', 'grater', 'slicer', 'cutter', 'strainer', 'sieve',
    'spatula', 'ladle', 'rolling pin', 'chimta', 'masala', 'spice',
    'storage', 'jar', 'canister', 'rack', 'organizer', 'kitchen',
    'food', 'dining', 'serve', 'serving', 'dinner set', 'casserole',
    'frying', 'roasting', 'baking', 'oven', 'microwave', 'stove',
    'gas', 'induction', 'water purifier', 'filter', 'ro ',
    'loofah', 'sponge', 'scrub', 'dish', 'cleaning', 'steel',
    'aluminium', 'nonstick', 'non-stick', 'iron', 'cast iron',
    'bamboo', 'wooden', 'coconut', 'beeswax'
]

ELECTRONICS_KEYWORDS = [
    'electronic', 'charger', 'charging', 'wireless', 'bluetooth', 'speaker',
    'headphone', 'earphone', 'earbuds', 'headset', 'power bank', 'cable',
    'usb', 'adapter', 'led', 'light', 'bulb', 'lamp', 'torch', 'fan',
    'heater', 'iron', 'trimmer', 'shaver', 'dryer', 'hair dryer',
    'straightener', 'curler', 'massager', 'smart watch', 'smartwatch',
    'watch', 'fitness band', 'camera', 'webcam', 'mouse', 'keyboard',
    'laptop', 'tablet', 'mobile', 'phone', 'cover', 'case', 'screen guard',
    'tempered', 'remote', 'tv', 'monitor', 'printer', 'router', 'wifi',
    'extension', 'socket', 'plug', 'surge', 'inverter', 'ups', 'battery',
    'solar', 'electric', 'digital', 'smart', 'sensor', 'detector',
    'cctv', 'drone', 'gaming', 'console', 'controller', 'hub',
    'data cable', 'aux', 'hdmi', 'memory card', 'pendrive', 'hard disk'
]

HOME_KEYWORDS = [
    'home', 'decor', 'decoration', 'wall', 'hanging', 'curtain', 'carpet',
    'mat', 'rug', 'bedsheet', 'pillow', 'cushion', 'towel', 'blanket',
    'organiser', 'basket', 'bin', 'dustbin', 'hanger', 'hook',
    'clock', 'mirror', 'frame', 'vase', 'pot', 'planter',
    'candle', 'incense', 'diffuser', 'aroma'
]

def classify_product(name):
    name_lower = name.lower()
    categories = []
    for kw in KITCHEN_KEYWORDS:
        if kw in name_lower:
            categories.append('Kitchen')
            break
    for kw in ELECTRONICS_KEYWORDS:
        if kw in name_lower:
            categories.append('Electronics')
            break
    for kw in HOME_KEYWORDS:
        if kw in name_lower:
            categories.append('Home & Decor')
            break
    if not categories:
        if any(w in name_lower for w in ["saree", "kurti", "lehenga", "dress", "top", "women's", "men's", "shirt", "pant", "jeans", "t-shirt", "suit", "salwar", "dupatta"]):
            categories.append('Fashion')
        elif any(w in name_lower for w in ["toy", "game", "puzzle"]):
            categories.append('Toys')
        elif any(w in name_lower for w in ["bag", "backpack", "wallet", "purse", "clutch", "handbag"]):
            categories.append('Bags')
        elif any(w in name_lower for w in ["shoe", "sandal", "slipper", "footwear", "heel"]):
            categories.append('Footwear')
        elif any(w in name_lower for w in ["jewel", "necklace", "earring", "bangle", "ring", "bracelet", "pendant", "chain", "mangalsutra"]):
            categories.append('Jewellery')
        elif any(w in name_lower for w in ["beauty", "makeup", "lipstick", "foundation", "cream", "lotion", "serum", "shampoo", "conditioner", "face", "skin", "hair"]):
            categories.append('Beauty')
        else:
            categories.append('Other')
    return categories

def clean_price(price_str):
    if not price_str:
        return None
    matches = re.findall(r'Rs\.?\s*(\d+[\.,]?\d*)', price_str.replace('\n', ' '))
    if matches:
        return float(matches[0].replace(',', ''))
    return None

kitchen_products = []
electronics_products = []
home_products = []

print("Scanning all 14 BaapStore PDF catalogs...")

for pdf_idx, pdf_file in enumerate(pdf_files):
    pdf_path = os.path.join(CATALOG_DIR, pdf_file)
    file_size_mb = os.path.getsize(pdf_path) / (1024 * 1024)
    print(f"[{pdf_idx+1}/{len(pdf_files)}] {pdf_file} ({file_size_mb:.1f} MB)...", end=" ", flush=True)
    
    file_k, file_e, file_h = 0, 0, 0
    try:
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                tables = page.extract_tables()
                if not tables:
                    continue
                for table in tables:
                    for row in table:
                        if not row or len(row) < 3 or row[0] == 'SKU':
                            continue
                        sku = row[0] if row[0] else ''
                        name = row[1].replace('\n', ' ').strip() if row[1] else ''
                        price_raw = row[2] if row[2] else ''
                        price = clean_price(price_raw)
                        if not name or not sku:
                            continue
                        cats = classify_product(name)
                        for cat in cats:
                            category_counter[cat] += 1
                        product = {'sku': sku, 'name': name, 'price': price, 'price_raw': price_raw.replace('\n', ' ').strip(), 'source_pdf': pdf_file}
                        if 'Kitchen' in cats:
                            kitchen_products.append(product)
                            file_k += 1
                        if 'Electronics' in cats:
                            electronics_products.append(product)
                            file_e += 1
                        if 'Home & Decor' in cats:
                            home_products.append(product)
                            file_h += 1
                        all_products.append(product)
    except Exception as e:
        print(f"ERROR: {e}")
        continue
    print(f"K:{file_k} E:{file_e} H:{file_h}")

# Deduplicate
def dedup(products):
    seen = set()
    unique = []
    for p in products:
        if p['sku'] not in seen:
            seen.add(p['sku'])
            unique.append(p)
    return unique

kitchen_products = dedup(kitchen_products)
electronics_products = dedup(electronics_products)
home_products = dedup(home_products)

# SAVE JSON FIRST
output = {
    'summary': {
        'total_scanned': len(all_products),
        'unique_skus': len(set(p['sku'] for p in all_products)),
        'categories': dict(category_counter.most_common()),
        'kitchen_unique': len(kitchen_products),
        'electronics_unique': len(electronics_products),
        'home_unique': len(home_products)
    },
    'kitchen_products': kitchen_products,
    'electronics_products': electronics_products,
    'home_products': home_products
}

output_path = os.path.join(CATALOG_DIR, 'extracted_products.json')
with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(output, f, indent=2, ensure_ascii=False)
print(f"\nJSON saved: {output_path}")

# Now print summaries
print(f"\n{'='*80}")
print(f"TOTAL: {len(all_products)} products scanned, {len(set(p['sku'] for p in all_products))} unique SKUs")
print(f"\nCategories: {dict(category_counter.most_common())}")
print(f"\nKitchen: {len(kitchen_products)} unique | Electronics: {len(electronics_products)} unique | Home: {len(home_products)} unique")

# Sort by price for best analysis
kitchen_products.sort(key=lambda x: x['price'] or 99999)
electronics_products.sort(key=lambda x: x['price'] or 99999)

print(f"\n{'='*80}")
print("TOP KITCHEN PRODUCTS (by lowest price = best margin potential):")
print(f"{'='*80}")
for i, p in enumerate(kitchen_products[:60]):
    price_str = f"Rs.{p['price']:.0f}" if p['price'] else p['price_raw']
    print(f"  {i+1}. [{p['sku']}] {p['name']} -- {price_str}")

print(f"\n{'='*80}")
print("TOP ELECTRONICS PRODUCTS (by lowest price):")
print(f"{'='*80}")
for i, p in enumerate(electronics_products[:60]):
    price_str = f"Rs.{p['price']:.0f}" if p['price'] else p['price_raw']
    print(f"  {i+1}. [{p['sku']}] {p['name']} -- {price_str}")
