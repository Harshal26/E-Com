import json, sys
sys.stdout.reconfigure(encoding='utf-8')

d = json.load(open(r'e:\Projects\E-com\Baapstore_Catalog\extracted_products.json', 'r', encoding='utf-8'))

print("=" * 80)
print("BAAPSTORE CATALOG SUMMARY")
print("=" * 80)
print(json.dumps(d['summary'], indent=2))

# Kitchen products analysis
kp = [p for p in d['kitchen_products'] if p['price']]
kp.sort(key=lambda x: x['price'])

print(f"\n{'='*80}")
print(f"KITCHEN PRODUCTS: {len(kp)} with valid prices (out of {d['summary']['kitchen_unique']} unique)")
print(f"{'='*80}")
print(f"Price range: Rs.{kp[0]['price']:.0f} - Rs.{kp[-1]['price']:.0f}")
print(f"Average price: Rs.{sum(p['price'] for p in kp)/len(kp):.0f}")

# Group kitchen by sub-type
kitchen_types = {}
type_keywords = {
    'Stainless Steel': ['stainless', 'steel'],
    'Lunch Box/Tiffin': ['lunch box', 'tiffin', 'lunch'],
    'Water Bottle/Flask': ['bottle', 'flask', 'thermos', 'sipper'],
    'Container/Storage': ['container', 'storage', 'jar', 'canister'],
    'Cookware': ['pan', 'kadhai', 'tawa', 'cookware', 'frying', 'pressure'],
    'Cutlery/Utensils': ['cutlery', 'spoon', 'fork', 'knife', 'ladle', 'spatula'],
    'Plates/Bowls': ['plate', 'bowl', 'thali', 'dinner set'],
    'Cleaning': ['cleaning', 'sponge', 'scrub', 'dish', 'loofah', 'cleaner'],
    'Chopper/Slicer': ['chopper', 'slicer', 'cutter', 'grater', 'peeler'],
    'Mixer/Blender': ['mixer', 'grinder', 'blender', 'juicer'],
    'Glass/Mug': ['glass', 'mug', 'cup', 'tumbler'],
    'Rack/Organizer': ['rack', 'organizer', 'organiser', 'stand', 'holder'],
    'Food Items': ['pickle', 'masala', 'food', 'spice', 'honey', 'chutney'],
}

for p in kp:
    name_lower = p['name'].lower()
    matched = False
    for type_name, keywords in type_keywords.items():
        if any(kw in name_lower for kw in keywords):
            if type_name not in kitchen_types:
                kitchen_types[type_name] = []
            kitchen_types[type_name].append(p)
            matched = True
            break
    if not matched:
        if 'Other Kitchen' not in kitchen_types:
            kitchen_types['Other Kitchen'] = []
        kitchen_types['Other Kitchen'].append(p)

print("\nKITCHEN SUB-CATEGORIES:")
for type_name, products in sorted(kitchen_types.items(), key=lambda x: -len(x[1])):
    prices = [p['price'] for p in products]
    print(f"\n  {type_name} ({len(products)} products) | Rs.{min(prices):.0f} - Rs.{max(prices):.0f}")
    # Show top 5 cheapest (best margin potential)
    products.sort(key=lambda x: x['price'])
    for i, p in enumerate(products[:5]):
        print(f"    {i+1}. Rs.{p['price']:.0f} | {p['name'][:80]} | {p['sku']}")

# Electronics analysis
ep = [p for p in d['electronics_products'] if p['price']]
ep.sort(key=lambda x: x['price'])

print(f"\n{'='*80}")
print(f"ELECTRONICS PRODUCTS: {len(ep)} with valid prices (out of {d['summary']['electronics_unique']} unique)")
print(f"{'='*80}")
print(f"Price range: Rs.{ep[0]['price']:.0f} - Rs.{ep[-1]['price']:.0f}")
print(f"Average price: Rs.{sum(p['price'] for p in ep)/len(ep):.0f}")

# Group electronics by sub-type
elec_types = {}
elec_keywords = {
    'Mobile Cases/Covers': ['mobile case', 'phone case', 'back cover', 'mobile cover'],
    'Cables & Adapters': ['cable', 'adapter', 'hdmi', 'usb', 'charger', 'cord'],
    'Remote Controls': ['remote'],
    'LED/Lights': ['led', 'light', 'bulb', 'lamp', 'torch'],
    'Speakers/Audio': ['speaker', 'headphone', 'earphone', 'earbuds', 'headset', 'bluetooth'],
    'Smart Watches': ['smart watch', 'smartwatch', 'fitness band', 'watch'],
    'Power Banks': ['power bank', 'battery'],
    'Computer Peripherals': ['mouse', 'keyboard', 'webcam', 'hub'],
    'Home Appliances': ['fan', 'heater', 'iron', 'trimmer', 'massager', 'dryer'],
    'Screen Guards/Tempered': ['tempered', 'screen guard', 'screen protector'],
}

for p in ep:
    name_lower = p['name'].lower()
    matched = False
    for type_name, keywords in elec_keywords.items():
        if any(kw in name_lower for kw in keywords):
            if type_name not in elec_types:
                elec_types[type_name] = []
            elec_types[type_name].append(p)
            matched = True
            break
    if not matched:
        if 'Other Electronics' not in elec_types:
            elec_types['Other Electronics'] = []
        elec_types['Other Electronics'].append(p)

print("\nELECTRONICS SUB-CATEGORIES:")
for type_name, products in sorted(elec_types.items(), key=lambda x: -len(x[1])):
    prices = [p['price'] for p in products]
    print(f"\n  {type_name} ({len(products)} products) | Rs.{min(prices):.0f} - Rs.{max(prices):.0f}")
    products.sort(key=lambda x: x['price'])
    for i, p in enumerate(products[:5]):
        print(f"    {i+1}. Rs.{p['price']:.0f} | {p['name'][:80]} | {p['sku']}")

# BEST PICKS - products with best margin potential for Tinyexports
print(f"\n{'='*80}")
print("BEST PICKS FOR TINYEXPORTS (aligned with eco/premium brand)")
print(f"{'='*80}")

# Filter for products that could fit Tinyexports brand
eco_keywords = ['bamboo', 'wooden', 'wood', 'coconut', 'steel', 'glass', 'cotton',
                'organic', 'natural', 'eco', 'jute', 'handmade', 'craft',
                'copper', 'brass', 'clay', 'ceramic', 'terracotta']

eco_kitchen = [p for p in kp if any(kw in p['name'].lower() for kw in eco_keywords)]
eco_kitchen.sort(key=lambda x: x['price'])

print(f"\n  ECO-FRIENDLY KITCHEN ({len(eco_kitchen)} products):")
for i, p in enumerate(eco_kitchen[:20]):
    print(f"    {i+1}. Rs.{p['price']:.0f} | {p['name'][:80]} | {p['sku']}")

eco_electronics = [p for p in ep if any(kw in p['name'].lower() for kw in eco_keywords)]
eco_electronics.sort(key=lambda x: x['price'])

print(f"\n  ECO-FRIENDLY ELECTRONICS ({len(eco_electronics)} products):")
for i, p in enumerate(eco_electronics[:10]):
    print(f"    {i+1}. Rs.{p['price']:.0f} | {p['name'][:80]} | {p['sku']}")
