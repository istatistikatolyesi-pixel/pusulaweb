#!/usr/bin/env python3
"""
Add detailed results (superPowers, developmentAreas, actionStep) to Pusula Kids data files.
This script adds placeholder content based on the existing content field.
"""

import re
import os
import json

DATA_DIR = "/Users/oguzhancicek/Desktop/Pusula/web/data/pusula-kids"

# Default super powers and development areas based on result category
DEFAULT_CONTENT = {
    "high": {
        "superPowers": [
            "Bu alanda güçlü bir potansiyel gösteriyor.",
            "Yaşına göre ileri düzeyde beceriler sergiliyor.",
            "Doğal bir yeteneği olduğu görülüyor."
        ],
        "developmentAreas": [
            "Bu güçlü yönünü daha da geliştirmek için fırsatlar yaratın.",
            "Başarılarını takdir edin ve cesaretlendirin."
        ],
        "actionStep": "Bu hafta, çocuğunuzun bu alandaki başarısını kutlayın ve ona bu yeteneğini kullanabileceği yeni fırsatlar sunun."
    },
    "medium": {
        "superPowers": [
            "Bu alanda gelişim gösteriyor.",
            "Potansiyeli var ve doğru destekle ilerleyebilir.",
            "Çaba gösteriyor ve öğrenmeye açık."
        ],
        "developmentAreas": [
            "Sabırlı olun, bu beceri zaman içinde gelişecek.",
            "Pratik yapması için fırsatlar yaratın."
        ],
        "actionStep": "Bu hafta, çocuğunuzla bu alanda birlikte pratik yapın. Küçük adımlarla ilerleme sağlayabilirsiniz."
    },
    "low": {
        "superPowers": [
            "Bu alan henüz gelişim aşamasında.",
            "Her çocuğun kendi gelişim hızı vardır.",
            "Farklı alanlarda güçlü olabilir."
        ],
        "developmentAreas": [
            "Baskı yapmadan, oyun yoluyla bu beceriyi destekleyin.",
            "Profesyonel destek gerekip gerekmediğini değerlendirin."
        ],
        "actionStep": "Bu hafta, çocuğunuzun bu alandaki zorluklarını anlayışla karşılayın ve ona güvenli bir ortam sağlayın."
    }
}

def process_js_file(filepath):
    """Process a single JS data file and add detailed results"""
    print(f"Processing: {filepath}")
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    
    # Find all results blocks that don't have superPowers
    # Pattern to match a result object with only title and content
    pattern = r'("(high|medium|low)":\s*\{[^}]*"title":\s*"[^"]+",\s*"content":\s*"[^"]+")\s*(\})'
    
    def add_detailed_fields(match):
        result_start = match.group(1)
        category = match.group(2)
        result_end = match.group(3)
        
        # Check if superPowers already exists
        if '"superPowers"' in result_start:
            return match.group(0)
        
        defaults = DEFAULT_CONTENT[category]
        
        # Build the new fields
        super_powers_json = json.dumps(defaults["superPowers"], ensure_ascii=False, indent=24)
        dev_areas_json = json.dumps(defaults["developmentAreas"], ensure_ascii=False, indent=24)
        action_step = defaults["actionStep"].replace('"', '\\"')
        
        # Format arrays properly
        super_powers_str = super_powers_json.replace('\n', '\n                                ')
        dev_areas_str = dev_areas_json.replace('\n', '\n                                ')
        
        new_fields = f''',
                                "superPowers": {super_powers_str},
                                "developmentAreas": {dev_areas_str},
                                "actionStep": "{action_step}"'''
        
        return f'{result_start}{new_fields}{result_end}'
    
    content = re.sub(pattern, add_detailed_fields, content)
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"  Updated: {filepath}")
        return True
    else:
        print(f"  No changes needed: {filepath}")
        return False

def main():
    """Main function"""
    updated_count = 0
    for filename in sorted(os.listdir(DATA_DIR)):
        if filename.startswith('data-kategori-') and filename.endswith('.js'):
            filepath = os.path.join(DATA_DIR, filename)
            if process_js_file(filepath):
                updated_count += 1
    
    print(f"\nDone! Updated {updated_count} files.")
    print("\nNote: Placeholder content was added. Please update with real content from your TXT source files.")

if __name__ == "__main__":
    main()
