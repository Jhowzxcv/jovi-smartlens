import os
import re

css_to_tw = {
    'app': 'min-h-screen flex flex-col',
    'container': 'max-w-[1240px] w-[calc(100%-3rem)] mx-auto',
    'secao': 'py-[clamp(4rem,8vw,7rem)] bg-white text-gray-900',
    'secao--clara': 'py-[clamp(4rem,8vw,7rem)] bg-gray-100 text-gray-900',
    'secao--escura': 'py-[clamp(4rem,8vw,7rem)] bg-[#161b26] text-white',
    'rotulo': 'mb-3 text-sm font-bold tracking-widest uppercase text-blue-600',
    'botao': 'inline-block px-7 py-3 rounded-full text-base font-semibold transition-colors duration-300',
    'botao--primario': 'bg-blue-600 text-white hover:bg-blue-500',
    'botao--vazado': 'bg-transparent border border-gray-200 text-gray-900 hover:border-blue-600 hover:text-blue-600',
    'link-seta': 'inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-500 hover:gap-3 transition-all',
    'cabecalho-secao': 'max-w-4xl mx-auto mb-[clamp(2.5rem,5vw,3.5rem)] text-center',
    'cabecalho-secao__titulo': 'mb-4 text-[clamp(1.7rem,3.2vw,2.6rem)] font-bold',
    'cabecalho-secao__texto': 'm-0 text-lg text-gray-500',
    'destaques': 'grid grid-cols-2 gap-6',
}

def convert_classes(match):
    classes = match.group(1).split()
    tw_classes = []
    for c in classes:
        if c in css_to_tw:
            tw_classes.append(css_to_tw[c])
        else:
            tw_classes.append(c)
    return 'className="' + ' '.join(tw_classes) + '"'

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = re.sub(r'className="([^"]+)"', convert_classes, content)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)

if __name__ == '__main__':
    base_dir = r'C:\Users\mjmdo\.gemini\antigravity\scratch\jovi-smartlens\src'
    for root, dirs, files in os.walk(base_dir):
        for file in files:
            if file.endswith('.jsx'):
                process_file(os.path.join(root, file))
    print("Done")
