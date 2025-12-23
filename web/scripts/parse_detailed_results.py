#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Pusula detaylı sonuç metinlerini parse edip veri dosyalarına ekler.
Txt dosyalarından kategori başlığı, genel değerlendirme, süper güçler,
gelişim alanları ve harekete geçirici ilk adım bilgilerini çıkarır.
"""

import re
import json
import os
from pathlib import Path

# Kategori mapping
CATEGORY_MAP = {
    'KATEGORİ 1': 'ask-hayati',
    'KATEGORİ 2': 'kariyer-basari',
    'KATEGORİ 3': 'kisisel-gelisim',
    'KATEGORİ 4': 'zihinsel-saglik',
    'KATEGORİ 5': 'sosyal-hayat',
    'KATEGORİ 6': 'ebeveynlik',
}

# Sonuç tipi mapping
RESULT_TYPE_MAP = {
    'Düşük Puan': 'low',
    'Orta Puan': 'medium',
    'Yüksek Puan': 'high',
}

def parse_detailed_results(txt_file_path):
    """Txt dosyasından detaylı sonuç metinlerini parse eder"""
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
        scale_match = re.match(r'Ölçek (\d+):\s*(.+)', line)
        if scale_match:
            scale_num = scale_match.group(1)
            scale_title = scale_match.group(2).strip()
            # Scale ID oluştur (başlıktan)
            scale_id = scale_title.lower()
            scale_id = re.sub(r'[^a-z0-9\s-]', '', scale_id)
            scale_id = re.sub(r'\s+', '-', scale_id).strip('-')
            # İlk kelimeyi al (örneğin "aşk-haritanız")
            scale_id = scale_id.split(':')[0] if ':' in scale_id else scale_id.split()[0] if scale_id else f'scale-{scale_num}'
            current_scale = f'scale-{scale_num}'
            if current_scale not in results:
                results[current_scale] = {}
            continue
        
        # Sonuç tipi (Düşük Puan, Orta Puan, Yüksek Puan)
        result_type_match = None
        for key, value in RESULT_TYPE_MAP.items():
            if key in line and ('Sonucu' in line or 'Puan' in line):
                result_type_match = value
                break
        
        if result_type_match:
            current_result_type = result_type_match
            if current_scale and current_result_type:
                if current_result_type not in results[current_scale]:
                    results[current_scale][current_result_type] = {}
                current_result = results[current_scale][current_result_type]
            continue
        
        if not current_result:
            i += 1
            continue
        
        # Kategori Başlığınız
        if 'Kategori Başlığınız:' in line:
            current_result['categoryTitle'] = line.replace('Kategori Başlığınız:', '').strip()
            i += 1
            continue
        
        # Genel Değerlendirme
        if line.startswith('Genel Değerlendirme:'):
            text = line.replace('Genel Değerlendirme:', '').strip()
            i += 1
            while i < len(lines) and lines[i].strip():
                next_line = lines[i].strip()
                # Sonraki bölüme geçildi mi kontrol et
                if any(keyword in next_line for keyword in ['Gizli Süper', 'Süper Güçleriniz', 'Gelişim Alanları', 'Harekete Geçirici', 'Ölçek', 'Kategori Başlığınız']):
                    break
                text += ' ' + next_line
                i += 1
            current_result['detailedContent'] = text.strip()
            continue
        
        # Gizli Süper Güçleriniz / Süper Güçleriniz
        if 'Gizli Süper Güçleriniz' in line or ('Süper Güçleriniz' in line and 'Gizli' not in line):
            powers = []
            i += 1
            while i < len(lines) and lines[i].strip():
                next_line = lines[i].strip()
                # Sonraki bölüme geçildi mi kontrol et
                if any(keyword in next_line for keyword in ['Gelişim Alanları', 'Harekete Geçirici', 'Ölçek', 'Kategori Başlığınız', 'Genel Değerlendirme']):
                    break
                # Liste öğesi formatı: "Başlık: Açıklama" veya "- Başlık: Açıklama"
                if ':' in next_line or next_line.startswith('-'):
                    power_text = next_line.lstrip('- ').strip()
                    if power_text:
                        powers.append(power_text)
                i += 1
            if powers:
                current_result['superPowers'] = powers
            continue
        
        # Gelişim Alanları & Pratik Tavsiyeler
        if 'Gelişim Alanları' in line:
            developments = []
            i += 1
            while i < len(lines) and lines[i].strip():
                next_line = lines[i].strip()
                # Sonraki bölüme geçildi mi kontrol et
                if any(keyword in next_line for keyword in ['Harekete Geçirici', 'Ölçek', 'Kategori Başlığınız', 'Genel Değerlendirme', 'Gizli Süper', 'Süper Güçleriniz']):
                    break
                # Liste öğesi formatı
                if ':' in next_line or next_line.startswith('-') or (len(next_line) > 30 and not any(keyword in next_line for keyword in ['Ölçek', 'Kategori'])):
                    dev_text = next_line.lstrip('- ').strip()
                    if dev_text:
                        developments.append(dev_text)
                i += 1
            if developments:
                current_result['developmentAreas'] = developments
            continue
        
        # Harekete Geçirici İlk Adım
        if 'Harekete Geçirici İlk Adım' in line:
            action_text = line.replace('Harekete Geçirici İlk Adım:', '').strip()
            i += 1
            while i < len(lines) and lines[i].strip():
                next_line = lines[i].strip()
                # Sonraki bölüme geçildi mi kontrol et
                if any(keyword in next_line for keyword in ['Ölçek', 'Kategori Başlığınız', 'Genel Değerlendirme', 'Gizli Süper', 'Süper Güçleriniz', 'Gelişim Alanları']):
                    break
                action_text += ' ' + next_line
                i += 1
            if action_text.strip():
                current_result['actionStep'] = action_text.strip()
            continue
        
        i += 1
    
    return results


def update_data_file(data_file_path, parsed_results):
    """Veri dosyasını günceller"""
    with open(data_file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # JavaScript dosyasını parse etmek için regex kullan
    # Her scale için results bölümünü bul ve güncelle
    for scale_key, scale_results in parsed_results.items():
        # Scale ID'yi bul (scale_key örneğin "scale-1")
        scale_num = scale_key.replace('scale-', '')
        
        # Her result tipi için
        for result_type, result_data in scale_results.items():
            # results.low, results.medium, results.high bölümünü bul
            pattern = rf"results:\s*\{{[^}}]*{result_type}:\s*\{{[^}}]*title:\s*\"[^\"]+\",\s*content:\s*\"[^\"]+\"[^}}]*\}}"
            
            # Daha esnek pattern
            pattern = rf"({result_type}:\s*\{{[^}}]*title:\s*\"[^\"]+\",\s*content:\s*\"[^\"]+\"[^}}]*\}})"
            
            match = re.search(pattern, content, re.DOTALL)
            if match:
                old_result = match.group(1)
                # Yeni result objesi oluştur
                new_result_parts = [f"{result_type}: {{"]
                
                # title
                title_match = re.search(r'title:\s*"([^"]+)"', old_result)
                if title_match:
                    new_result_parts.append(f'title: "{title_match.group(1)}",')
                
                # content (kısa içerik - backward compatibility)
                content_match = re.search(r'content:\s*"([^"]+)"', old_result)
                if content_match:
                    short_content = content_match.group(1)[:200] + "..." if len(content_match.group(1)) > 200 else content_match.group(1)
                    new_result_parts.append(f'content: "{short_content}",')
                
                # Yeni alanları ekle
                if 'categoryTitle' in result_data:
                    new_result_parts.append(f'categoryTitle: "{result_data["categoryTitle"]}",')
                if 'detailedContent' in result_data:
                    # Escape quotes
                    detailed = result_data['detailedContent'].replace('"', '\\"').replace('\n', '\\n')
                    new_result_parts.append(f'detailedContent: "{detailed}",')
                if 'superPowers' in result_data:
                    powers_str = json.dumps(result_data['superPowers'], ensure_ascii=False)
                    new_result_parts.append(f'superPowers: {powers_str},')
                if 'developmentAreas' in result_data:
                    devs_str = json.dumps(result_data['developmentAreas'], ensure_ascii=False)
                    new_result_parts.append(f'developmentAreas: {devs_str},')
                if 'actionStep' in result_data:
                    action = result_data['actionStep'].replace('"', '\\"').replace('\n', '\\n')
                    new_result_parts.append(f'actionStep: "{action}",')
                
                new_result = ' '.join(new_result_parts) + '}'
                
                # Eski result'ı yeni ile değiştir
                content = content.replace(old_result, new_result)
    
    # Güncellenmiş içeriği dosyaya yaz
    with open(data_file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"✅ {data_file_path} güncellendi")


def main():
    """Ana fonksiyon"""
    base_dir = Path(__file__).parent.parent.parent
    txt_dir = base_dir / 'pusula '
    data_dir = base_dir / 'web' / 'data' / 'pusula'
    
    # Tüm kategori txt dosyalarını bul
    txt_files = {
        'KATEGORİ 1': txt_dir / 'KATEGORİ 1- AŞK HAYATI & İLİŞKİLER sorular ve cevap kütüphanesi.txt',
        'KATEGORİ 2': txt_dir / 'KATEGORİ 2- KARİYER & BAŞARI sorular ve cevap kütüphanesi.txt',
        'KATEGORİ 3': txt_dir / 'KATEGORİ 3- KİŞİSEL GELİŞİM & FARKINDALIK sorular ve cevap kütüphanesi.txt',
        'KATEGORİ 4': txt_dir / 'KATEGORİ 4- ZİHİNSEL SAĞLIK & STRES YÖNETİMİ sorular ve cevap kütüphanesi.txt',
        'KATEGORİ 5': txt_dir / 'KATEGORİ 5- SOSYAL HAYAT & İLETİŞİM cevap kütüphanesi.txt',
        'KATEGORİ 6': txt_dir / 'KATEGORİ 6- EBEVEYNLİK PUSULASI & ÇOCUK GELİŞİMİ sorular ve cevaplar kütüphanesi.txt',
    }
    
    data_files = {
        'KATEGORİ 1': data_dir / 'data-ask-hayati.js',
        'KATEGORİ 2': data_dir / 'data-kariyer-basari.js',
        'KATEGORİ 3': data_dir / 'data-kisisel-gelisim.js',
        'KATEGORİ 4': data_dir / 'data-zihinsel-saglik.js',
        'KATEGORİ 5': data_dir / 'data-sosyal-hayat.js',
        'KATEGORİ 6': data_dir / 'data-ebeveynlik.js',
    }
    
    for cat_key, txt_file in txt_files.items():
        if not txt_file.exists():
            print(f"⚠️  {txt_file} bulunamadı, atlanıyor...")
            continue
        
        print(f"📖 {cat_key} parse ediliyor...")
        parsed_results = parse_detailed_results(txt_file)
        
        if cat_key in data_files:
            data_file = data_files[cat_key]
            if data_file.exists():
                update_data_file(data_file, parsed_results)
            else:
                print(f"⚠️  {data_file} bulunamadı, atlanıyor...")
        else:
            print(f"⚠️  {cat_key} için veri dosyası mapping'i bulunamadı")
    
    print("\n✅ Tüm dosyalar güncellendi!")


if __name__ == '__main__':
    main()

