#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Pusula Kids TXT dosyalarını JavaScript formatına çevirir
"""

import re
import json
import sys
import os

def parse_txt_to_js(txt_file_path, output_file_path):
    """TXT dosyasını okuyup JavaScript dosyasına çevirir"""
    
    with open(txt_file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Kategori başlığını bul
    category_match = re.search(r'KATEGORİ \d+: ([^\n]+)', content)
    category_title = category_match.group(1).strip() if category_match else "Kategori"
    
    # Kategori açıklamasını bul
    desc_match = re.search(r'KATEGORİ \d+: [^\n]+\n([^\n]+(?:\n[^\n]+)?)', content)
    category_desc = desc_match.group(1).strip() if desc_match else ""
    
    # Ölçekleri bul
    scale_pattern = r'Ölçek \d+: ([^:]+):\s*([^\n]+)\s*Sorular:'
    scales = []
    
    scale_sections = re.split(r'Ölçek \d+:', content)[1:]  # İlk boş string'i atla
    
    for idx, section in enumerate(scale_sections, start=1):
        # Ölçek başlığı ve açıklaması
        title_match = re.search(r'^([^:]+):\s*([^\n]+)', section, re.MULTILINE)
        if not title_match:
            continue
            
        scale_title = title_match.group(1).strip()
        scale_description = title_match.group(2).strip()
        
        # Scale ID oluştur (Türkçe karakterleri değiştir, küçük harf, boşlukları tire ile değiştir)
        scale_id = scale_title.lower()
        scale_id = scale_id.replace('ı', 'i').replace('ğ', 'g').replace('ü', 'u')
        scale_id = scale_id.replace('ş', 's').replace('ö', 'o').replace('ç', 'c')
        scale_id = re.sub(r'[^a-z0-9\s-]', '', scale_id)
        scale_id = re.sub(r'\s+', '-', scale_id).strip('-')
        
        # Soruları bul
        questions_section = section.split('Sorular:')[1] if 'Sorular:' in section else ""
        questions_section = questions_section.split('Değerlendirme Sonuçları:')[0]
        
        questions = []
        # Her satırı kontrol et - soru metni soru işareti ile biter
        lines = questions_section.split('\n')
        current_question = None
        current_option = None
        
        for line in lines:
            line = line.strip()
            if not line:
                continue
            
            # Soru metni - soru işareti ile bitiyor ve A) ile başlamıyor
            # Ama soru metninin içinde A), B), C) seçenekleri olabilir
            if '?' in line and not re.match(r'^[ABC]\)', line):
                # Önceki soruyu kaydet
                if current_question and len(current_question['options']) == 3:
                    questions.append(current_question)
                
                # Soru metninde seçenekler var mı kontrol et
                # Örnek: "Soru metni? A) Seçenek A B) Seçenek B C) Seçenek C"
                # Daha esnek pattern: soru metni + A) + B) + C) (her biri boşlukla ayrılmış)
                question_with_options_pattern = r'^(.+\?)\s+(A\)\s+[^B]+?)\s+(B\)\s+[^C]+?)\s+(C\)\s+.+?)$'
                match = re.match(question_with_options_pattern, line, re.DOTALL)
                
                if not match:
                    # Alternatif pattern: A), B), C) arasında farklı boşluklar olabilir
                    # Önce A) pozisyonunu bul
                    a_match = re.search(r'\s+(A\)\s+)', line)
                    if a_match:
                        question_end_pos = a_match.start()
                        question_text = line[:question_end_pos].strip()
                        options_part = line[question_end_pos:].strip()
                        
                        # A), B), C) seçeneklerini ayır
                        option_pattern = r'([ABC])\)\s+([^ABC]+?)(?=\s+[ABC]\)|$)'
                        options_matches = re.findall(option_pattern, options_part)
                        
                        if len(options_matches) == 3:
                            options_dict = {}
                            for opt_key, opt_text in options_matches:
                                options_dict[opt_key] = opt_text.strip()
                            
                            current_question = {
                                'text': question_text,
                                'options': options_dict,
                                'scores': {'A': 3, 'B': 2, 'C': 1}
                            }
                        else:
                            # Seçenekler ayrıştırılamadı, sadece soru metni
                            current_question = {
                                'text': line,
                                'options': {},
                                'scores': {'A': 3, 'B': 2, 'C': 1}
                            }
                    else:
                        # Soru metninde seçenekler yok, sadece soru var
                        current_question = {
                            'text': line,
                            'options': {},
                            'scores': {'A': 3, 'B': 2, 'C': 1}
                        }
                else:
                    # İlk pattern eşleşti
                    question_text = match.group(1).strip()
                    option_a = match.group(2).strip()
                    option_b = match.group(3).strip()
                    option_c = match.group(4).strip()
                    
                    # A), B), C) öneklerini kaldır
                    option_a = re.sub(r'^A\)\s*', '', option_a).strip()
                    option_b = re.sub(r'^B\)\s*', '', option_b).strip()
                    option_c = re.sub(r'^C\)\s*', '', option_c).strip()
                    
                    current_question = {
                        'text': question_text,
                        'options': {
                            'A': option_a,
                            'B': option_b,
                            'C': option_c
                        },
                        'scores': {'A': 3, 'B': 2, 'C': 1}
                    }
                current_option = None
            
            # Seçenekler - A), B), C) ile başlıyor (ayrı satırlarda)
            elif re.match(r'^[ABC]\)', line):
                option_match = re.match(r'^([ABC])\)\s*(.+)$', line)
                if option_match and current_question:
                    option_key = option_match.group(1)
                    option_text = option_match.group(2).strip()
                    current_question['options'][option_key] = option_text
        
        # Son soruyu da ekle
        if current_question and len(current_question['options']) == 3:
            questions.append(current_question)
        
        # Sonuçları bul
        results_section = section.split('Değerlendirme Sonuçları:')[1] if 'Değerlendirme Sonuçları:' in section else ""
        
        high_result = {'title': '', 'content': ''}
        medium_result = {'title': '', 'content': ''}
        low_result = {'title': '', 'content': ''}
        
        # Yüksek Puan Sonucu
        high_pattern = r'Yüksek Puan Sonucu[^\n]*\nKategori Başlığınız: ([^\n]+)\nGenel Değerlendirme:\s*([^\n]+(?:\n(?!Gizli Süper|Gelişim|Orta|Düşük|Ölçek)[^\n]+)*)'
        high_match = re.search(high_pattern, results_section, re.DOTALL)
        if high_match:
            high_result['title'] = high_match.group(1).strip()
            # Genel değerlendirme metnini temizle ve ilk 1000 karakter al
            content = high_match.group(2).strip()
            # Çok uzun metinleri kısalt
            if len(content) > 800:
                # Son cümleyi bul
                sentences = content.split('.')
                content = '.'.join(sentences[:5]) + '.'
            high_result['content'] = content
        
        # Orta Puan Sonucu  
        medium_pattern = r'Orta Puan Sonucu[^\n]*\nKategori Başlığınız: ([^\n]+)\nGenel Değerlendirme:\s*([^\n]+(?:\n(?!Gizli Süper|Gelişim|Düşük|Ölçek)[^\n]+)*)'
        medium_match = re.search(medium_pattern, results_section, re.DOTALL)
        if medium_match:
            medium_result['title'] = medium_match.group(1).strip()
            content = medium_match.group(2).strip()
            if len(content) > 800:
                sentences = content.split('.')
                content = '.'.join(sentences[:5]) + '.'
            medium_result['content'] = content
        
        # Düşük Puan Sonucu
        low_pattern = r'Düşük Puan Sonucu[^\n]*\nKategori Başlığınız: ([^\n]+)\nGenel Değerlendirme:\s*([^\n]+(?:\n(?!Gizli Süper|Gelişim|Ölçek)[^\n]+)*)'
        low_match = re.search(low_pattern, results_section, re.DOTALL)
        if low_match:
            low_result['title'] = low_match.group(1).strip()
            content = low_match.group(2).strip()
            if len(content) > 800:
                sentences = content.split('.')
                content = '.'.join(sentences[:5]) + '.'
            low_result['content'] = content
        
        if questions:  # Sadece soruları olan ölçekleri ekle
            scales.append({
                'id': scale_id,
                'title': scale_title,
                'description': scale_description,
                'icon': 'fa-solid fa-chart-line',  # Varsayılan icon
                'questions': questions,
                'results': {
                    'high': high_result,
                    'medium': medium_result,
                    'low': low_result
                },
                'pointRanges': {'high': len(questions) * 3 * 0.8, 'medium': len(questions) * 3 * 0.6}
            })
    
    # JavaScript dosyası oluştur - JSON ile escape edilmiş description
    # Description'daki çift tırnakları escape et
    escaped_title = json.dumps(category_title, ensure_ascii=False)
    escaped_desc = json.dumps(category_desc, ensure_ascii=False)
    
    js_content = f"""// KATEGORİ: {category_title}
const kategoriData = {{
    title: {escaped_title},
    description: {escaped_desc},
    icon: "fa-solid fa-heart",
    scales: {json.dumps(scales, ensure_ascii=False, indent=8)}
}};

export default kategoriData;
"""
    
    with open(output_file_path, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"✅ {output_file_path} oluşturuldu ({len(scales)} ölçek, {sum(len(s['questions']) for s in scales)} soru)")

if __name__ == '__main__':
    # Kategori dosyalarını işle
    base_dir = '/Users/oguzhancicek/Desktop/Pusula/pusula çocuk'
    output_dir = '/Users/oguzhancicek/Desktop/Pusula/web/data/pusula-kids'
    
    for i in range(1, 6):
        txt_file = f'{base_dir}/KATEGORİ {i} soru ve cevap kütüphanesi.txt'
        js_file = f'{output_dir}/data-kategori-{i}.js'
        
        if os.path.exists(txt_file):
            parse_txt_to_js(txt_file, js_file)
        else:
            print(f"⚠️  {txt_file} bulunamadı")

