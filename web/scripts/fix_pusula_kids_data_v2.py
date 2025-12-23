#!/usr/bin/env python3
"""
Fix Pusula Kids data files - separate title and description properly (v2)
"""

import re
import os

DATA_DIR = "/Users/oguzhancicek/Desktop/Pusula/web/data/pusula-kids"

def fix_file(filepath):
    """Fix a single data file"""
    print(f"Processing: {filepath}")
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Store original for comparison
    original = content
    
    # Find all scales with problematic title format
    # Pattern matches title with \n in it
    lines = content.split('\n')
    new_lines = []
    i = 0
    
    while i < len(lines):
        line = lines[i]
        
        # Check for problematic title line (contains \n in the string)
        if '"title":' in line and '\\n' in line:
            # Extract parts
            match = re.search(r'"title":\s*"(.+)"', line)
            if match:
                full_title = match.group(1)
                # Split by \n
                parts = full_title.split('\\n')
                
                if len(parts) >= 2:
                    real_title = parts[0].strip()
                    real_description = parts[1].strip()
                    
                    # Remove trailing "Sorular" if present
                    if real_description.endswith('Sorular'):
                        real_description = real_description[:-7].strip()
                    
                    # Replace the title line
                    indent = line[:len(line) - len(line.lstrip())]
                    new_title_line = f'{indent}"title": "{real_title}",'
                    new_lines.append(new_title_line)
                    
                    # Check next line for description
                    if i + 1 < len(lines) and '"description":' in lines[i + 1]:
                        # Replace the description too
                        desc_indent = lines[i + 1][:len(lines[i + 1]) - len(lines[i + 1].lstrip())]
                        new_desc_line = f'{desc_indent}"description": "{real_description}",'
                        new_lines.append(new_desc_line)
                        i += 2  # Skip both lines
                        continue
                    
                    i += 1
                    continue
        
        # Check for problematic id line (too long)
        if '"id":' in line and len(line) > 100:
            match = re.search(r'"id":\s*"([^"]+)"', line)
            if match:
                old_id = match.group(1)
                # Create clean id - take first 3-4 meaningful parts
                parts = old_id.split('-')
                clean_parts = []
                skip_words = ['olcek', 'cocugunuzun', 'yardimci', 'potansiyelini', 'anlamaniza', 'kesfetmenize', 'bu']
                
                for p in parts:
                    if p and p.lower() not in skip_words:
                        clean_parts.append(p)
                    if len(clean_parts) >= 4:
                        break
                
                if len(clean_parts) < 2:
                    clean_parts = parts[:4]
                
                new_id = '-'.join(clean_parts)
                line = line.replace(f'"{old_id}"', f'"{new_id}"')
        
        new_lines.append(line)
        i += 1
    
    content = '\n'.join(new_lines)
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"  Fixed: {filepath}")
        return True
    else:
        print(f"  No changes needed: {filepath}")
        return False

def main():
    """Main function"""
    fixed_count = 0
    for filename in sorted(os.listdir(DATA_DIR)):
        if filename.startswith('data-kategori-') and filename.endswith('.js'):
            filepath = os.path.join(DATA_DIR, filename)
            if fix_file(filepath):
                fixed_count += 1
    
    print(f"\nDone! Fixed {fixed_count} files.")

if __name__ == "__main__":
    main()
