#!/usr/bin/env python3
"""Builds the two release candidates from the saved live copies (guarded string edits; any miss aborts).
usage: python3 build.py [bundle_sha]   -> writes candidate/390d4907.html and candidate/cc6bc2c2.html"""
import sys, pathlib, subprocess, hashlib, base64
D = pathlib.Path(__file__).parent
SHA = sys.argv[1] if len(sys.argv) > 1 else 'bb0900846bfd20c2ce0a95f754bcf1384429cd60'
OLD = 'c913bd111b7b3f389f69f09ddceb234784f63385'

def edit(s, a, b):
    assert s.count(a) == 1, (a[:70], s.count(a))
    return s.replace(a, b)

# 1) Show Page loader (390d4907): re-pin the bundle, add the hidden-native-YouTube guard.
s = (D / 'live/390d4907-rev4.html').read_text(encoding='utf8')
assert s.count(OLD) == 2
s = s.replace(OLD, SHA)
GUARD = ("function yt(){if(!on())return;var a=document.querySelectorAll('#SITE_PAGES iframe[src*=\"youtube.com/embed\"],#SITE_PAGES iframe[src*=\"youtube-nocookie.com/embed\"]');"
         "for(var i=0;i<a.length;i++){var f=a[i];if(f.closest('#gbm-showpage,#gbm-media-hub,#gbm-podcast-sec')||f.offsetWidth>1||f.offsetHeight>1)continue;f.setAttribute('data-gbm-yt',f.src);f.src='about:blank'}}\n"
         "var ytObs;function guard(){if(!on()||ytObs)return;try{ytObs=new MutationObserver(yt);ytObs.observe(document,{childList:true,subtree:true});yt();setTimeout(function(){ytObs.disconnect();ytObs=null},20000)}catch(e){}}\n")
s = edit(s, "function sync(){promo();", GUARD + "function sync(){promo();guard();")
# Fresh commits are often refused by cdn/fastly (Lesson 113), so try the other jsDelivr hosts; SRI pins the exact bytes.
blob = subprocess.check_output(['git', 'show', SHA + ':sports-live/show-widget.js'], cwd=D)
SRI = 'sha256-' + base64.b64encode(hashlib.sha256(blob).digest()).decode()
OLDL = "var s=document.createElement('script');s.id='gbm-show-bundle';s.async=true;s.src='https://cdn.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@" + SHA + "/sports-live/show-widget.js';s.onload=promo;s.onerror=function(){loaded=false};document.head.appendChild(s)}"
NEWL = ("var H=['cdn','fastly','gcore'],n=0;(function add(){var s=document.createElement('script');s.id='gbm-show-bundle';s.async=true;s.integrity='" + SRI + "';s.crossOrigin='anonymous';"
        "s.src='https://'+H[n]+'.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@" + SHA + "/sports-live/show-widget.js';s.onload=promo;s.onerror=function(){s.remove();if(++n<H.length)add();else loaded=false};document.head.appendChild(s)})()}")
s = edit(s, OLDL, NEWL)
(D / 'candidate').mkdir(exist_ok=True)
(D / 'candidate/390d4907.html').write_text(s, encoding='utf8')

# 2) Podcast section (cc6bc2c2): reuse the episode list if the section is rebuilt (no second Worker fetch).
p = (D / 'live/cc6bc2c2-rev5.html').read_text(encoding='utf8')
p = edit(p, "function load(root){if(booted)return;booted=true;fetch(API)", "function load(root){if(booted)return;booted=true;if(eps){build(root,eps);return}fetch(API)")
p = edit(p, "button.yr{flex:0 0 auto;min-height:40px", "button.yr{flex:0 0 auto;min-height:44px")  # 44 px tap target
(D / 'candidate/cc6bc2c2.html').write_text(p, encoding='utf8')
print('ok', SHA)
