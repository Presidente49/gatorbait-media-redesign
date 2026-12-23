# Builds the three hub bundles with working headshots. Usage: python3 build.py <commit that holds the images>
import json,sys,re
D='deploy/roster-photos-20261223';sha=sys.argv[1];assert re.fullmatch('[0-9a-f]{40}',sha)
exec(re.search(r'^SRC=.*$',open(D+'/build/photos.py').read(),re.M).group(0))
ph=json.load(open(D+'/build/photos.json'))
def one(t,a,b):
    assert t.count(a)==1,(t.count(a),a[:60]);return t.replace(a,b)
for s,f in SRC.items():
    t=open(f).read()
    if s=='womens-basketball': [ph[s].pop(n) for n in ('Jade Weathersby','Jordan Jones','Kiyomi McMiller')]
    dirs=sorted({v.rsplit('/',1)[0]+'/' for v in ph[s].values()})
    m={n:str(dirs.index(v.rsplit('/',1)[0]+'/'))+v.rsplit('/',1)[1][:-5] for n,v in ph[s].items()}
    a="  function safeUrl(u) {"
    t=one(t,a,"  /* Headshots: our own copies, looked up by player name, so no outside address is needed. No photo on file: the jersey number shows instead. */\n  var PH_HOSTS = ['cdn', 'gcore', 'fastly'], PH_BASE = '.jsdelivr.net/gh/Presidente49/gatorbait-media-redesign@"+sha+"/', PH_DIRS = "+json.dumps(dirs)+", PH = "+json.dumps(m,ensure_ascii=False,separators=(',',':'))+";\n  function photoUrl(n, h) { var v = Object.prototype.hasOwnProperty.call(PH, n) ? PH[n] : ''; return v ? 'https://' + PH_HOSTS[h || 0] + PH_BASE + PH_DIRS[+v.charAt(0)] + v.slice(1) + '.webp' : ''; }\n  function noPhoto(no) { return '<span class=\"p-ni\" aria-hidden=\"true\">' + esc(no) + '</span>'; }\n  document.addEventListener('error', function (e) {\n    var i = e.target; if (!i || i.tagName !== 'IMG' || !i.hasAttribute('data-ph')) return;\n    var h = +i.getAttribute('data-h') + 1;\n    if (h < PH_HOSTS.length) { i.setAttribute('data-h', h); i.src = photoUrl(i.getAttribute('data-ph'), h); } else i.outerHTML = noPhoto(i.getAttribute('data-no'));\n  }, true);\n"+a)
    t=one(t,"im = safeUrl(p.img);","im = photoUrl(p.name);")
    t=one(t,"""<td class="ph">' + (im ? '<img loading="lazy" decoding="async\"""","""<td class="ph">' + (im ? '<img data-ph="' + esc(p.name) + '" data-h="0" data-no="' + esc(p.no) + '" loading="lazy" decoding="async\"""")
    t=one(t,"""'<span class="p-ni"></span>'""","noPhoto(p.no)")
    t=one(t,"Photos courtesy UAA (University Athletic Association) and the photographers credited there; images load from FloridaGators.com and are not re-hosted. See the official Florida Gators photo galleries.","Photos: Florida Athletics.")
    t=one(t,"#R .ros td.ph img,#R .ros .p-ni{","#R .ros .p-ni{display:flex!important;align-items:center;justify-content:center;color:#0021a5;font:800 20px/1 Barlow,sans-serif}#R .ros td.ph img,#R .ros .p-ni{")
    if s=='womens-basketball':
        # FloridaGators.com, read Dec. 23, 2026: 10 players. Three on the Nov. 3 snapshot are no longer listed.
        gone={'Jade Weathersby','Jordan Jones','Kiyomi McMiller'};i=t.find('/*SNAP*/')+8;snap,n=json.JSONDecoder().raw_decode(t[i:])
        snap['roster']=[p for p in snap['roster'] if p['name'] not in gone];assert len(snap['roster'])==10
        snap['rosterUpdated']='Dec. 23, 2026'
        for p in snap['roster']: p['home']=p['home'].replace('Domincan','Dominican')
        t=t[:i]+json.dumps(snap,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+t[i+n:]
    t=one(t,"'#R .s-statgrid{display:grid;","'#R .s-statgrid>*{min-width:0}#R .s-statgrid{display:grid;")
    o='%s/sport-hub-%s.js'%(D,s);open(o,'w').write(t);print(o,len(t))
