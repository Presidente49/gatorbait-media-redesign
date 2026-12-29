#!/usr/bin/env python3
"""Assemble index.html. The column is copied word for word from story.json (pulled from the live post); nothing here rewrites it. usage: build.py OUTDIR"""
import json,html,os,shutil,sys
here=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1]
S=json.load(open(f'{here}/story.json'));P=S['paras'];e=lambda t:html.escape(t,quote=False)
PULL={4:'How did a defense that ranked dead last in the SEC and 110th in the nation sack the heir to the fabled Manning throne five times?',13:'"It\'s a whole lot easier to play quarterback when the O-line plays good."',18:'"We got better today."'}
o=[]
for i,t in enumerate(P):
    o.append(f'    <p class="{"epi" if i==0 else "drop" if i==1 else ""}">{e(t)}</p>'.replace(' class=""',''))
    if i==9: o.append('    <figure><img data-src="img/story-2.webp" width="1300" height="866" alt="Florida players sing and celebrate in the locker room after the win at Texas."><figcaption>The Florida locker room in Austin. Photo courtesy <a href="https://floridagators.com">UAA</a> and <a href="https://www.instagram.com/hannahmorganphoto/">Hannah White</a>.</figcaption></figure>')
    if i in PULL: o.append(f'    <blockquote aria-hidden="true">{e(PULL[i])}</blockquote>')
h=open(f'{here}/template.html').read().replace('<!--STORY-->','\n'.join(o))
open(f'{out}/index.html','w').write(h)
for f in('year-one.css','year-one.js'): shutil.copy(f'{here}/{f}',out)
print(len(P),'paragraphs',sum(len(t.split()) for t in P),'words')
