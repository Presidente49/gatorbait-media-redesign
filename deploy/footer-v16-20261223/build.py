import re
K=':is(#_#_#_#_#_,'
def boost(css):
    css=re.sub(r'/\*.*?\*/','',css,flags=re.S)
    def sel(m):
        s=m.group(1).strip()
        if not s or s.startswith('@'): return m.group(0)
        out=[]
        for x in re.split(r',(?![^(]*\))',s):
            x=x.strip()
            pe=re.search(r'(::[\w-]+)$',x); tail=pe.group(1) if pe else ''
            out.append(K+(x[:-len(tail)] if tail else x)+')'+tail)
        return ','.join(out)+'{'
    css=re.sub(r'([^{}]+)\{',sel,css)
    css=re.sub(r'(?<!!important)(?=[;}])','',css)
    return re.sub(r'\s*\n\s*','',css)
foot='<style id="gbm-footer-v16">'+boost(open('foot.css').read())+'</style><script>'+open('foot.js').read().strip()+'</script>'
open('foot.html','w').write(foot);print(len(foot))
