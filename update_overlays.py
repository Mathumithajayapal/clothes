import os
import re

dir_path = r'c:\Users\thanu\Downloads\Clothing & Fashion Boutique\clothing'

replacements = {
    'from-black/80 via-black/30 to-transparent': 'from-black/90 via-black/60 to-black/30',
    'from-black/75 via-black/20 to-transparent': 'from-black/90 via-black/60 to-black/30',
    'from-[#1a1a1a]/90 via-[#1a1a1a]/40 to-transparent': 'from-[#1a1a1a]/95 via-[#1a1a1a]/70 to-[#1a1a1a]/40',
    'bg-[#1a1a1a]/80': 'bg-[#1a1a1a]/90',
    'bg-white/50 dark:bg-[#0f0f0f]/70': 'bg-white/80 dark:bg-[#0f0f0f]/90',
    'from-black/40 to-transparent': 'from-black/70 to-black/30',
    'from-black/50 via-black/30 to-black/60': 'from-black/70 via-black/50 to-black/80',
    'from-black/30 via-transparent to-black/30': 'from-black/60 via-black/40 to-black/60',
    'from-[#1a1a1a]/60 via-transparent to-[#1a1a1a]/60': 'from-[#1a1a1a]/80 via-[#1a1a1a]/50 to-[#1a1a1a]/80',
    'from-[#1a1a1a]/80 via-[#1a1a1a]/50 to-[#1a1a1a]/80': 'from-[#1a1a1a]/90 via-[#1a1a1a]/70 to-[#1a1a1a]/90',
    'from-[#1a1a1a]/80 via-transparent to-[#1a1a1a]/40': 'from-[#1a1a1a]/90 via-[#1a1a1a]/50 to-[#1a1a1a]/60',
    'from-[#1a1a1a] via-[#1a1a1a]/95 to-[#c9a96e]/10': 'from-[#1a1a1a] via-[#1a1a1a]/95 to-[#c9a96e]/30',
    'from-transparent via-[#c9a96e]/30 to-transparent': 'from-transparent via-[#c9a96e]/50 to-transparent'
}

for root, _, files in os.walk(dir_path):
    for file in files:
        if file.endswith('.html'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            new_content = content
            for old, new in replacements.items():
                new_content = new_content.replace(old, new)
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f'Updated {file}')
