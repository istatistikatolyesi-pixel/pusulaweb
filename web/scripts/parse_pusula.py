#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Pusula içeriklerini JSON formatına çeviren script
"""

import json
import re
import os

def parse_category_file(file_path):
    """Bir kategori dosyasını parse eder"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    lines = content.split('\n')
    
    # Kategori adını bul
    category_name = None
    for line in lines:
        if line.startswith('KATEGORİ'):
            category_name = line.split(':')[1].strip()
            break
    
    # Ölçekleri bul
    tests = []
    current_test = None
    current_question = None
    
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        
        # Yeni ölçek başlangıcı
        if line.startswith('Ölçek'):
            if current_test:
                tests.append(current_test)
            
            test_match = re.match(r'Ölçek (\d+): (.+)', line)
            if test_match:
                test_num, test_title = test_match.groups()
                current_test = {
                    'id': f'test-{test_num}',
                    'title': test_title,
                    'questions': []
                }
        
        # Soru başlangıcı (numara yok, direkt soru metni)
        elif current_test and line and not line.startswith('A)') and not line.startswith('B)') and not line.startswith('C)') and not line.startswith('Ölçek') and not line.startswith('KATEGORİ') and not line.startswith('Pusula:'):
            # Eğer bir önceki satır boşsa veya önceki soru tamamlanmışsa, yeni soru başlıyor olabilir
            if i > 0 and (not lines[i-1].strip() or lines[i-1].strip().endswith('?')):
                # Mevcut soru varsa ve cevapları varsa, onu ekle
                if current_question and 'answers' in current_question and len(current_question['answers']) == 3:
                    current_test['questions'].append(current_question)
                
                # Yeni soru başlat
                if '?' in line or line.endswith('?'):
                    current_question = {
                        'id': len(current_test['questions']) + 1,
                        'question': line,
                        'answers': {}
                    }
        
        # Cevaplar
        elif current_question and (line.startswith('A)') or line.startswith('B)') or line.startswith('C)')):
            answer_match = re.match(r'([ABC])\)\s*(.+)', line)
            if answer_match:
                answer_key, answer_text = answer_match.groups()
                # Puanlama: A=10, B=5, C=1 (genelde, bazı sorularda tersi olabilir)
                # Şu an için standart puanlama kullanıyoruz
                score_map = {'A': 10, 'B': 5, 'C': 1}
                current_question['answers'][answer_key] = {
                    'text': answer_text.strip(),
                    'score': score_map.get(answer_key, 5)
                }
        
        i += 1
    
    # Son testi ekle
    if current_test:
        if current_question and 'answers' in current_question:
            current_test['questions'].append(current_question)
        tests.append(current_test)
    
    return {
        'category': category_name,
        'tests': tests
    }

def parse_results_file(file_path):
    """Sonuç metinlerini parse eder"""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Cevap kütüphanesi bölümünü bul
    results_section = content.split('Pusula: Cevap Kütüphanesi')[1] if 'Pusula: Cevap Kütüphanesi' in content else content
    
    lines = results_section.split('\n')
    
    results = {}
    current_test = None
    current_result_type = None
    current_result = None
    
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        
        # Ölçek başlangıcı
        if line.startswith('Ölçek'):
            test_match = re.match(r'Ölçek (\d+):', line)
            if test_match:
                test_num = test_match.group(1)
                current_test = f'test-{test_num}'
                if current_test not in results:
                    results[current_test] = {}
        
        # Sonuç tipi (Düşük, Orta, Yüksek)
        elif current_test and ('Düşük Puan' in line or 'Orta Puan' in line or 'Yüksek Puan' in line):
            if 'Düşük' in line:
                current_result_type = 'dusuk'
            elif 'Orta' in line:
                current_result_type = 'orta'
            elif 'Yüksek' in line:
                current_result_type = 'yuksek'
            
            if current_test and current_result_type:
                if current_result_type not in results[current_test]:
                    results[current_test][current_result_type] = {}
                current_result = results[current_test][current_result_type]
        
        # Kategori Başlığı
        elif current_result and line.startswith('Kategori Başlığınız:'):
            current_result['baslik'] = line.replace('Kategori Başlığınız:', '').strip()
        
        # Genel Değerlendirme
        elif current_result and line.startswith('Genel Değerlendirme:'):
            text = line.replace('Genel Değerlendirme:', '').strip()
            # Sonraki satırları da ekle (boş satır gelene kadar)
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith('Gizli') and not lines[i].strip().startswith('Gelişim'):
                text += ' ' + lines[i].strip()
                i += 1
            current_result['genel'] = text
            continue
        
        # Gizli Süper Güçleriniz
        elif current_result and ('Gizli Süper Güçleriniz' in line or 'Süper Güçleriniz' in line):
            powers = []
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith('Gelişim'):
                power_line = lines[i].strip()
                if ':' in power_line or power_line.startswith('-'):
                    powers.append(power_line.lstrip('- ').strip())
                i += 1
            current_result['superGuc'] = powers
            continue
        
        # Gelişim Alanları & Pratik Tavsiyeler
        elif current_result and 'Gelişim Alanları' in line:
            developments = []
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith('Harekete'):
                dev_line = lines[i].strip()
                if ':' in dev_line or dev_line.startswith('-') or (len(dev_line) > 30 and not dev_line.startswith('Ölçek')):
                    developments.append(dev_line.lstrip('- ').strip())
                i += 1
            current_result['gelisim'] = developments
            continue
        
        # Harekete Geçirici İlk Adım
        elif current_result and 'Harekete Geçirici İlk Adım' in line:
            text = line.replace('Harekete Geçirici İlk Adım:', '').strip()
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith('Ölçek') and not lines[i].strip().startswith('KATEGORİ'):
                text += ' ' + lines[i].strip()
                i += 1
            current_result['ilkAdim'] = text
            continue
        
        i += 1
    
    return results

# Ana işlem
if __name__ == '__main__':
    base_dir = '/Users/oguzhancicek/Desktop/Pusula/pusula '
    output_dir = '/Users/oguzhancicek/Desktop/Pusula/web/data/pusula'
    
    os.makedirs(output_dir, exist_ok=True)
    
    # Tüm kategori dosyalarını bul
    import glob
    all_files = glob.glob(f'{base_dir}/KATEGORİ *.txt')
    
    # Kategori numaralarına göre sırala
    category_files = {}
    for file_path in all_files:
        # Dosya adından kategori numarasını çıkar
        match = re.search(r'KATEGORİ[İI]?[_\s]*(\d+)', os.path.basename(file_path))
        if match:
            cat_num = int(match.group(1))
            # Eğer bu kategori için henüz dosya yoksa veya bu dosya daha uzunsa (tam içerikli)
            if cat_num not in category_files or os.path.getsize(file_path) > os.path.getsize(category_files[cat_num]):
                category_files[cat_num] = file_path
    
    # Her kategoriyi işle
    for cat_num in sorted(category_files.keys()):
        file_path = category_files[cat_num]
        print(f'Processing Category {cat_num}: {file_path}')
        
        try:
            # Soruları parse et
            questions_data = parse_category_file(file_path)
            
            # Sonuçları parse et
            results_data = parse_results_file(file_path)
            
            # Birleştir
            category_data = {
                'id': cat_num,
                'name': questions_data['category'],
                'tests': []
            }
            
            for test in questions_data['tests']:
                test_id = test['id']
                test_result = results_data.get(test_id, {})
                
                category_data['tests'].append({
                    **test,
                    'results': test_result
                })
            
            # JSON olarak kaydet
            output_file = f'{output_dir}/category_{cat_num}.json'
            with open(output_file, 'w', encoding='utf-8') as f:
                json.dump(category_data, f, ensure_ascii=False, indent=2)
            
            print(f'✓ Saved: {output_file} ({len(category_data["tests"])} tests)')
        except Exception as e:
            print(f'✗ Error processing category {cat_num}: {e}')
            import traceback
            traceback.print_exc()

print('Done!')

