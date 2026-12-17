# Réécrit les liens absolus d'un build Astro (format "file") en liens relatifs, pour l'aperçu.
import os, re, sys
root = sys.argv[1]
def cible(path):
    path, _, frag = path.partition('#')
    path = path.strip('/')
    if path == '': f = 'index.html'
    elif os.path.isfile(os.path.join(root, path)): f = path
    elif os.path.isfile(os.path.join(root, path + '.html')): f = path + '.html'
    elif os.path.isfile(os.path.join(root, path, 'index.html')): f = path + '/index.html'
    else: f = path
    return f + (('#' + frag) if frag else '')
for d, _, files in os.walk(root):
    for n in files:
        if not n.endswith('.html'): continue
        p = os.path.join(d, n)
        depth = os.path.relpath(p, root).count('/')
        pre = '../' * depth
        s = open(p, encoding='utf-8').read()
        s = re.sub(r'(href|src|action)="/(?!/)([^"]*)"', lambda m: f'{m.group(1)}="{pre}{cible(m.group(2))}"', s)
        open(p, 'w', encoding='utf-8').write(s)
