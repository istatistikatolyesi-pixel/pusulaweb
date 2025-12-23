#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Txt dosyalarından sonuç metinlerini çıkarıp JavaScript veri dosyalarını günceller
"""

import re
import os
import json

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
                        'results': {}
                    }
        
        # Sonuç tipi (Düşük, Orta, Yüksek)
        elif current_scale and ('Düşük Puan' in line or 'Orta Puan' in line or 'Yüksek Puan' in line):
            if 'Düşük' in line:
                current_result_type = 'low'
            elif 'Orta' in line:
                current_result_type = 'medium'
            elif 'Yüksek' in line:
                current_result_type = 'high'
            
            if current_scale and current_result_type:
                if current_result_type not in results[current_scale]['results']:
                    results[current_scale]['results'][current_result_type] = {}
                current_result = results[current_scale]['results'][current_result_type]
        
        # Kategori Başlığı
        elif current_result is not None and line.startswith('Kategori Başlığınız:'):
            current_result['categoryTitle'] = line.replace('Kategori Başlığınız:', '').strip()
        
        # Genel Değerlendirme
        elif current_result is not None and line.startswith('Genel Değerlendirme:'):
            text = line.replace('Genel Değerlendirme:', '').strip()
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith('Gizli') and not lines[i].strip().startswith('Süper') and not lines[i].strip().startswith('Gelişim'):
                next_line = lines[i].strip()
                if next_line:
                    text += ' ' + next_line
                i += 1
            current_result['detailedContent'] = text.strip()
            continue
        
        # Gizli Süper Güçleriniz / Süper Güçleriniz
        elif current_result is not None and ('Gizli Süper Güçleriniz' in line or 'Süper Güçleriniz' in line):
            powers = []
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith('Gelişim'):
                power_line = lines[i].strip()
                # "Güç Adı: Açıklama" formatındaki satırları al
                if ':' in power_line:
                    powers.append(power_line)
                elif power_line and not power_line.startswith('Ölçek'):
                    # Eğer ":" yoksa ama satır uzunsa, önceki gücün devamı olabilir
                    if powers:
                        powers[-1] += ' ' + power_line
                    else:
                        powers.append(power_line)
                i += 1
            if powers:
                current_result['superPowers'] = powers
            continue
        
        # Gelişim Alanları & Pratik Tavsiyeler
        elif current_result is not None and 'Gelişim Alanları' in line:
            developments = []
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith('Harekete'):
                dev_line = lines[i].strip()
                if ':' in dev_line:
                    developments.append(dev_line)
                elif dev_line and not dev_line.startswith('Ölçek') and not dev_line.startswith('KATEGORİ'):
                    # Eğer ":" yoksa ama satır uzunsa, önceki tavsiyenin devamı olabilir
                    if developments:
                        developments[-1] += ' ' + dev_line
                    else:
                        developments.append(dev_line)
                i += 1
            if developments:
                current_result['developmentAreas'] = developments
            continue
        
        # Harekete Geçirici İlk Adım
        elif current_result is not None and 'Harekete Geçirici İlk Adım' in line:
            text = line.replace('Harekete Geçirici İlk Adım:', '').strip()
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith('Ölçek') and not lines[i].strip().startswith('KATEGORİ'):
                next_line = lines[i].strip()
                if next_line:
                    text += ' ' + next_line
                i += 1
            current_result['actionStep'] = text.strip()
            continue
        
        i += 1
    
    return results

def build_result_obj(result_type, result_data, fallback_title):
    """
    Tek bir result objesini string olarak üretir.
    """
    parts = [f"{result_type}: {{"]
    title = result_data.get('categoryTitle') or fallback_title or ''
    parts.append(f'title: "{title}",')

    # content: varsa mevcut content, yoksa detailed'dan kısalt
    base_content = result_data.get('content', '')
    if not base_content:
        detailed = result_data.get('detailedContent', '')
        base_content = detailed[:100] + '...' if len(detailed) > 100 else detailed
    parts.append(f'content: "{base_content}",')

    if result_data.get('categoryTitle'):
        parts.append(f'categoryTitle: "{result_data["categoryTitle"]}",')

    if result_data.get('detailedContent'):
        detailed = result_data['detailedContent'].replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n')
        parts.append(f'detailedContent: "{detailed}",')

    if result_data.get('superPowers'):
        escaped_powers = [p.replace('\\', '\\\\').replace('"', '\\"') for p in result_data['superPowers']]
        powers_str = '[' + ', '.join([f'"{p}"' for p in escaped_powers]) + ']'
        parts.append(f'superPowers: {powers_str},')

    if result_data.get('developmentAreas'):
        escaped_devs = [d.replace('\\', '\\\\').replace('"', '\\"') for d in result_data['developmentAreas']]
        devs_str = '[' + ', '.join([f'"{d}"' for d in escaped_devs]) + ']'
        parts.append(f'developmentAreas: {devs_str},')

    if result_data.get('actionStep'):
        action = result_data['actionStep'].replace('\\', '\\\\').replace('"', '\\"').replace('\n', '\\n')
        parts.append(f'actionStep: "{action}"')

    return '\n                '.join(parts) + '\n            }'


def update_js_file(js_file_path, parsed_results):
    """JavaScript dosyasını günceller"""
    with open(js_file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # scales array'ini bul
    scales_match = re.search(r'scales:\s*\[', content)
    if not scales_match:
        print("  ⚠ scales array bulunamadı")
        return content
    
    scales_start = scales_match.end()
    
    # Tüm ölçeklerin pozisyonlarını bul (index'e göre)
    scales_positions = []
    i = scales_start
    brace_count = 0
    in_string = False
    string_char = None
    scale_start_pos = None
    
    while i < len(content):
        char = content[i]
        
        # String içinde miyiz?
        if char in ['"', "'"] and (i == 0 or content[i-1] != '\\'):
            if not in_string:
                in_string = True
                string_char = char
            elif char == string_char:
                in_string = False
                string_char = None
        
        # String dışındayken brace say
        if not in_string:
            if char == '{':
                if brace_count == 0:
                    scale_start_pos = i
                brace_count += 1
            elif char == '}':
                brace_count -= 1
                if brace_count == 0 and scale_start_pos is not None:
                    scales_positions.append((scale_start_pos, i + 1))
                    scale_start_pos = None
                elif brace_count < 0:  # scales array'i bitti
                    break
        i += 1
    
    # Her ölçek için result objelerini güncelle (ölçek numarasına göre)
    for scale_num_str, scale_data in sorted(parsed_results.items(), key=lambda x: int(x[0])):
        scale_index = int(scale_num_str) - 1  # Ölçek 1 -> index 0
        
        if scale_index >= len(scales_positions):
            print(f"  ⚠ Ölçek {scale_num_str} (index {scale_index}) bulunamadı - toplam {len(scales_positions)} ölçek var")
            continue
        
        scale_start_pos, scale_end_pos = scales_positions[scale_index]
        scale_section = content[scale_start_pos:scale_end_pos]
        
        # Bu ölçeğin results bölümünü bul
        results_match = re.search(r'results:\s*(?:results:\s*)?\{', scale_section)
        if not results_match:
            print(f"  ⚠ Results bölümü bulunamadı: Ölçek {scale_num_str}")
            continue
        
        results_start = scale_start_pos + results_match.start()
        
        # results bloğunun sonunu bul (brace eşleştirme)
        brace_count = 0
        in_string = False
        string_char = None
        j = results_start
        while j < scale_end_pos:
            char = content[j]
            if char in ['"', "'"] and content[j-1] != '\\\\':
                if not in_string:
                    in_string = True
                    string_char = char
                elif char == string_char:
                    in_string = False
                    string_char = None
            if not in_string:
                if char == '{':
                    brace_count += 1
                elif char == '}':
                    brace_count -= 1
                    if brace_count == 0:
                        results_end = j + 1
                        break
            j += 1
        else:
            print(f"  ⚠ Results bloğu kapanışı bulunamadı: Ölçek {scale_num_str}")
            continue

        # Yeni results bloğunu oluştur
        result_parts = ["results: {"]
        for rtype in ['high', 'medium', 'low']:
            rdata = scale_data['results'].get(rtype, {})
            result_parts.append(build_result_obj(rtype, rdata, scale_data.get('title', '')))
        new_results_block = '\n            '.join(result_parts) + '\n        }'

        # Eski results bloğunu yeni ile değiştir
        content = content[:results_start] + new_results_block + content[results_end:]

        print(f"  ✓ Ölçek {scale_num_str} results güncellendi")
    
    return content

# Ana işlem
if __name__ == '__main__':
    base_dir = '/Users/oguzhancicek/Desktop/Pusula'
    
    # Pusula kategorileri
    pusula_txt_files = {
        'ask-hayati': f'{base_dir}/pusula /KATEGORİ 1- AŞK HAYATI & İLİŞKİLER sorular ve cevap kütüphanesi.txt',
        'kariyer-basari': f'{base_dir}/pusula /KATEGORİ 2- KARİYER & BAŞARI sorular ve cevap kütüphanesi.txt',
        'kisisel-gelisim': f'{base_dir}/pusula /KATEGORİ 3- KİŞİSEL GELİŞİM & FARKINDALIK sorular ve cevap kütüphanesi.txt',
        'zihinsel-saglik': f'{base_dir}/pusula /KATEGORİ 4- ZİHİNSEL SAĞLIK & STRES YÖNETİMİ sorular ve cevap kütüphanesi.txt',
        'sosyal-hayat': f'{base_dir}/pusula /KATEGORİ 5- SOSYAL HAYAT & İLETİŞİM cevap kütüphanesi.txt',
        'ebeveynlik': f'{base_dir}/pusula /KATEGORİ 6- EBEVEYNLİK PUSULASI & ÇOCUK GELİŞİMİ sorular ve cevaplar kütüphanesi.txt',
    }
    
    pusula_js_files = {
        'ask-hayati': f'{base_dir}/web/data/pusula/data-ask-hayati.js',
        'kariyer-basari': f'{base_dir}/web/data/pusula/data-kariyer-basari.js',
        'kisisel-gelisim': f'{base_dir}/web/data/pusula/data-kisisel-gelisim.js',
        'zihinsel-saglik': f'{base_dir}/web/data/pusula/data-zihinsel-saglik.js',
        'sosyal-hayat': f'{base_dir}/web/data/pusula/data-sosyal-hayat.js',
        'ebeveynlik': f'{base_dir}/web/data/pusula/data-ebeveynlik.js',
    }
    
    print("Pusula kategorileri güncelleniyor...")
    for cat_id, txt_file in pusula_txt_files.items():
        if not os.path.exists(txt_file):
            print(f"⚠ Dosya bulunamadı: {txt_file}")
            continue
        
        print(f"\n📁 {cat_id} işleniyor...")
        try:
            parsed_results = parse_results_from_txt(txt_file)
            js_file = pusula_js_files[cat_id]
            
            if os.path.exists(js_file):
                updated_content = update_js_file(js_file, parsed_results)
                with open(js_file, 'w', encoding='utf-8') as f:
                    f.write(updated_content)
                print(f"✓ {js_file} güncellendi")
            else:
                print(f"⚠ JS dosyası bulunamadı: {js_file}")
        except Exception as e:
            print(f"✗ Hata: {e}")
            import traceback
            traceback.print_exc()
    
    print("\n✅ Tamamlandı!")

