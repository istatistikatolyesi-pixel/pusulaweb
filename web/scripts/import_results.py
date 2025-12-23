#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Txt dosyalarından sonuç metinlerini çıkarıp JavaScript veri dosyalarına ekler.
Her ölçeğin results bloğunu tamamen yeniden yazar.
"""

import re
import os

def parse_results_from_txt(txt_file_path):
    """Txt dosyasından sonuç metinlerini parse eder"""
    with open(txt_file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Cevap kütüphanesi bölümünü bul
    if 'Pusula: Cevap Kütüphanesi' in content:
        results_section = content.split('Pusula: Cevap Kütüphanesi')[1]
    else:
        results_section = content
    
    lines = results_section.split('\n')
    
    results = {}
    current_scale = None
    current_result_type = None
    current_result = None
    
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        
        # Ölçek başlangıcı
        if line.startswith('Ölçek'):
            match = re.match(r'Ölçek (\d+):\s*(.+)', line)
            if match:
                scale_num = match.group(1)
                scale_title = match.group(2)
                current_scale = scale_num
                if current_scale not in results:
                    results[current_scale] = {
                        'title': scale_title,
                        'results': {'high': {}, 'medium': {}, 'low': {}}
                    }
                current_result = None
                current_result_type = None
        
        # Sonuç tipi (Düşük, Orta, Yüksek)
        elif current_scale and ('Düşük Puan' in line or 'Orta Puan' in line or 'Yüksek Puan' in line):
            if 'Düşük' in line:
                current_result_type = 'low'
            elif 'Orta' in line:
                current_result_type = 'medium'
            elif 'Yüksek' in line:
                current_result_type = 'high'
            
            current_result = results[current_scale]['results'][current_result_type]
        
        # Kategori Başlığı
        elif current_result is not None and line.startswith('Kategori Başlığınız:'):
            current_result['categoryTitle'] = line.replace('Kategori Başlığınız:', '').strip()
        
        # Genel Değerlendirme
        elif current_result is not None and line.startswith('Genel Değerlendirme:'):
            text = line.replace('Genel Değerlendirme:', '').strip()
            i += 1
            while i < len(lines):
                next_line = lines[i].strip()
                if not next_line or next_line.startswith('Gizli') or next_line.startswith('Süper') or next_line.startswith('Gelişim'):
                    break
                text += ' ' + next_line
                i += 1
            current_result['detailedContent'] = text.strip()
            continue
        
        # Gizli Süper Güçleriniz / Süper Güçleriniz
        elif current_result is not None and ('Gizli Süper Güçleriniz' in line or 'Süper Güçleriniz' in line):
            powers = []
            i += 1
            while i < len(lines):
                power_line = lines[i].strip()
                if not power_line or power_line.startswith('Gelişim') or power_line.startswith('Ölçek') or 'Puan Sonucu' in power_line:
                    break
                if ':' in power_line:
                    powers.append(power_line)
                elif power_line and powers:
                    powers[-1] += ' ' + power_line
                i += 1
            if powers:
                current_result['superPowers'] = powers
            continue
        
        # Gelişim Alanları & Pratik Tavsiyeler
        elif current_result is not None and 'Gelişim Alanları' in line:
            developments = []
            i += 1
            while i < len(lines):
                dev_line = lines[i].strip()
                if not dev_line or dev_line.startswith('Harekete') or dev_line.startswith('Ölçek') or 'Puan Sonucu' in dev_line:
                    break
                if ':' in dev_line:
                    developments.append(dev_line)
                elif dev_line and developments:
                    developments[-1] += ' ' + dev_line
                i += 1
            if developments:
                current_result['developmentAreas'] = developments
            continue
        
        # Harekete Geçirici İlk Adım
        elif current_result is not None and 'Harekete Geçirici İlk Adım' in line:
            text = line.replace('Harekete Geçirici İlk Adım:', '').strip()
            i += 1
            while i < len(lines):
                next_line = lines[i].strip()
                if not next_line or next_line.startswith('Ölçek') or 'Puan Sonucu' in next_line or next_line.startswith('KATEGORİ'):
                    break
                text += ' ' + next_line
                i += 1
            current_result['actionStep'] = text.strip()
            continue
        
        i += 1
    
    return results


def escape_js_string(s):
    """JavaScript string için escape işlemi"""
    if not s:
        return ''
    return s.replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n').replace('\r', '')


def build_result_object_inline(result_type, txt_data, orig_title, orig_content):
    """Tek bir result objesini tek satırda JavaScript formatında oluşturur"""
    parts = []
    
    # Title - categoryTitle varsa onu kullan, yoksa orijinali koru
    title = txt_data.get('categoryTitle', orig_title) or orig_title
    parts.append(f'title: "{escape_js_string(title)}"')
    
    # Content - orijinali koru
    parts.append(f'content: "{escape_js_string(orig_content)}"')
    
    # categoryTitle
    if txt_data.get('categoryTitle'):
        parts.append(f'categoryTitle: "{escape_js_string(txt_data["categoryTitle"])}"')
    
    # detailedContent
    if txt_data.get('detailedContent'):
        parts.append(f'detailedContent: "{escape_js_string(txt_data["detailedContent"])}"')
    
    # superPowers
    if txt_data.get('superPowers'):
        powers_escaped = [f'"{escape_js_string(p)}"' for p in txt_data['superPowers']]
        parts.append(f'superPowers: [{", ".join(powers_escaped)}]')
    
    # developmentAreas
    if txt_data.get('developmentAreas'):
        areas_escaped = [f'"{escape_js_string(a)}"' for a in txt_data['developmentAreas']]
        parts.append(f'developmentAreas: [{", ".join(areas_escaped)}]')
    
    # actionStep
    if txt_data.get('actionStep'):
        parts.append(f'actionStep: "{escape_js_string(txt_data["actionStep"])}"')
    
    return f'{result_type}: {{ {", ".join(parts)} }}'


def extract_original_values(results_block):
    """Mevcut results bloğundan title ve content değerlerini çıkarır"""
    originals = {'high': {}, 'medium': {}, 'low': {}}
    
    for result_type in ['high', 'medium', 'low']:
        # Format: result_type: { title: "...", content: "..." }
        pattern = rf'{result_type}:\s*\{{\s*title:\s*"([^"]*)",\s*content:\s*"([^"]*)"'
        match = re.search(pattern, results_block)
        if match:
            originals[result_type]['title'] = match.group(1)
            originals[result_type]['content'] = match.group(2)
        else:
            originals[result_type]['title'] = ''
            originals[result_type]['content'] = ''
    
    return originals


def update_js_file(js_file_path, parsed_results):
    """JavaScript dosyasını günceller - her ölçeğin results bloğunu yeniden yazar"""
    with open(js_file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Her results bloğunu bul ve güncelle
    # Pattern: results: { ... }, pointRanges
    pattern = r'results:\s*\{[^}]*high:\s*\{[^}]+\}[^}]*medium:\s*\{[^}]+\}[^}]*low:\s*\{[^}]+\}\s*\}'
    
    matches = list(re.finditer(pattern, content))
    
    if len(matches) != len(parsed_results):
        print(f"  ⚠ Ölçek sayısı uyuşmuyor: dosyada {len(matches)}, txt'de {len(parsed_results)}")
    
    # Sondan başa doğru değiştir (offset'leri bozmamak için)
    for scale_num in sorted(parsed_results.keys(), key=int, reverse=True):
        scale_index = int(scale_num) - 1
        
        if scale_index >= len(matches):
            print(f"  ⚠ Ölçek {scale_num} bulunamadı")
            continue
        
        match = matches[scale_index]
        old_block = match.group(0)
        
        # Orijinal title ve content değerlerini çıkar
        originals = extract_original_values(old_block)
        
        # Yeni results bloğunu oluştur
        txt_data = parsed_results[scale_num]['results']
        
        new_parts = []
        for result_type in ['high', 'medium', 'low']:
            orig = originals[result_type]
            txt = txt_data.get(result_type, {})
            new_parts.append(build_result_object_inline(
                result_type, 
                txt, 
                orig.get('title', ''), 
                orig.get('content', '')
            ))
        
        new_block = 'results: {\n                    ' + ',\n                    '.join(new_parts) + '\n              }'
        
        # Değiştir
        content = content[:match.start()] + new_block + content[match.end():]
        print(f"  ✓ Ölçek {scale_num} güncellendi")
    
    return content


def main():
    base_dir = '/Users/oguzhancicek/Desktop/Pusula'
    
    categories = {
        'ask-hayati': {
            'txt': f'{base_dir}/pusula /KATEGORİ 1- AŞK HAYATI & İLİŞKİLER sorular ve cevap kütüphanesi.txt',
            'js': f'{base_dir}/web/data/pusula/data-ask-hayati.js'
        },
        'kariyer-basari': {
            'txt': f'{base_dir}/pusula /KATEGORİ 2- KARİYER & BAŞARI sorular ve cevap kütüphanesi.txt',
            'js': f'{base_dir}/web/data/pusula/data-kariyer-basari.js'
        },
        'kisisel-gelisim': {
            'txt': f'{base_dir}/pusula /KATEGORİ 3- KİŞİSEL GELİŞİM & FARKINDALIK sorular ve cevap kütüphanesi.txt',
            'js': f'{base_dir}/web/data/pusula/data-kisisel-gelisim.js'
        },
        'zihinsel-saglik': {
            'txt': f'{base_dir}/pusula /KATEGORİ 4- ZİHİNSEL SAĞLIK & STRES YÖNETİMİ sorular ve cevap kütüphanesi.txt',
            'js': f'{base_dir}/web/data/pusula/data-zihinsel-saglik.js'
        },
        'sosyal-hayat': {
            'txt': f'{base_dir}/pusula /KATEGORİ 5- SOSYAL HAYAT & İLETİŞİM cevap kütüphanesi.txt',
            'js': f'{base_dir}/web/data/pusula/data-sosyal-hayat.js'
        },
        'ebeveynlik': {
            'txt': f'{base_dir}/pusula /KATEGORİ 6- EBEVEYNLİK PUSULASI & ÇOCUK GELİŞİMİ sorular ve cevaplar kütüphanesi.txt',
            'js': f'{base_dir}/web/data/pusula/data-ebeveynlik.js'
        },
    }
    
    print("Pusula sonuç metinleri aktarılıyor...\n")
    
    for cat_id, files in categories.items():
        txt_file = files['txt']
        js_file = files['js']
        
        if not os.path.exists(txt_file):
            print(f"⚠ Txt dosyası bulunamadı: {txt_file}")
            continue
        
        if not os.path.exists(js_file):
            print(f"⚠ JS dosyası bulunamadı: {js_file}")
            continue
        
        print(f"📁 {cat_id} işleniyor...")
        
        try:
            # Txt'den sonuçları parse et
            parsed_results = parse_results_from_txt(txt_file)
            
            # JS dosyasını güncelle
            updated_content = update_js_file(js_file, parsed_results)
            
            # Dosyayı kaydet
            with open(js_file, 'w', encoding='utf-8') as f:
                f.write(updated_content)
            
            print(f"✓ {cat_id} tamamlandı\n")
            
        except Exception as e:
            print(f"✗ Hata ({cat_id}): {e}")
            import traceback
            traceback.print_exc()
            print()
    
    print("✅ Tamamlandı!")


if __name__ == '__main__':
    main()
