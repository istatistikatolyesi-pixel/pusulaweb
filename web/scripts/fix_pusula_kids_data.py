#!/usr/bin/env python3
"""
Fix Pusula Kids data files - separate title and description properly
"""

import re
import os

DATA_DIR = "/Users/oguzhancicek/Desktop/Pusula/web/data/pusula-kids"

def fix_scale_data(content):
    """Fix the title and description fields in scales"""
    
    # Pattern to match the problematic title field
    # Example: "title": "Sözel Zekâ (Kelimelerin Büyücüsü)\nBu ölçek...\nSorular",
    pattern = r'"title":\s*"([^"]+?)\\n([^"]+?)\\nSorular"'
    
    def replace_title(match):
        real_title = match.group(1).strip()
        real_description = match.group(2).strip()
        return f'"title": "{real_title}"'
    
    # Fix titles
    content = re.sub(pattern, replace_title, content)
    
    # Also fix description fields that contain question text
    # Pattern: "description": "Some question text? A) ... B) ... C) ..."
    desc_pattern = r'"description":\s*"[^"]+\?\s*A\)[^"]+B\)[^"]+C\)[^"]+"'
    
    # We need to extract the real description from the title pattern
    # Let's do a more comprehensive fix
    
    return content

def fix_file(filepath):
    """Fix a single data file"""
    print(f"Processing: {filepath}")
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Store original for comparison
    original = content
    
    # Find all scales and fix them
    # Pattern for the problematic structure
    pattern = r'("id":\s*"[^"]+",\s*"title":\s*")([^"]+?)\\n([^"]+?)\\nSorular(",\s*"description":\s*")[^"]+(")'
    
    def fix_scale(match):
        id_and_title_start = match.group(1)
        real_title = match.group(2).strip()
        real_description = match.group(3).strip()
        desc_start = match.group(4)
        desc_end = match.group(5)
        
        return f'{id_and_title_start}{real_title}{desc_start}{real_description}{desc_end}'
    
    content = re.sub(pattern, fix_scale, content)
    
    # Also fix the id field which is also messed up
    # The id should be a clean slug
    id_pattern = r'"id":\s*"([^"]+)"'
    
    def clean_id(match):
        old_id = match.group(1)
        # Create a clean id from the first part before the description
        # Just take the first meaningful part
        parts = old_id.split('-')
        # Take only the first few meaningful parts (up to 4-5 words)
        clean_parts = []
        for p in parts:
            if p and not any(skip in p.lower() for skip in ['olcek', 'cocugunuzun', 'yardimci', 'potansiyelini', 'anlamaniza']):
                clean_parts.append(p)
            if len(clean_parts) >= 4:
                break
        
        if len(clean_parts) < 2:
            # Fallback to simple slug
            clean_parts = parts[:4]
        
        new_id = '-'.join(clean_parts)
        return f'"id": "{new_id}"'
    
    # Only apply id fix if the id is suspiciously long
    lines = content.split('\n')
    new_lines = []
    for line in lines:
        if '"id":' in line and len(line) > 100:
            # This id is too long, fix it
            match = re.search(r'"id":\s*"([^"]+)"', line)
            if match:
                old_id = match.group(1)
                # Create clean id
                parts = old_id.split('-')[:5]  # Take first 5 parts max
                new_id = '-'.join(p for p in parts if p)
                line = line.replace(f'"{old_id}"', f'"{new_id}"')
        new_lines.append(line)
    
    content = '\n'.join(new_lines)
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"  Fixed: {filepath}")
    else:
        print(f"  No changes needed: {filepath}")

def main():
    """Main function"""
    for filename in os.listdir(DATA_DIR):
        if filename.startswith('data-kategori-') and filename.endswith('.js'):
            filepath = os.path.join(DATA_DIR, filename)
            fix_file(filepath)
    
    print("\nDone! Please verify the changes.")

if __name__ == "__main__":
    main()
