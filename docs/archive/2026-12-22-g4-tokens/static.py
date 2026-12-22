"""Old style.css against new style.css with each token put in: the same declarations? Covers what Chromium does not show (-moz-)."""
import difflib,re,sys
old,new,tok=(open(p).read() for p in sys.argv[1:4])
nc=lambda s:re.sub(r"/\*.*?\*/","",s,flags=re.S)
T=dict(re.findall(r"--([\w-]+):\s*([^;]+);",nc(tok)))
KEEP=set("p n i c1 c2 c3 c4 b1 b2 gap".split())
def sub(s):
    while True:
        u=re.sub(r"var\(--([\w-]+)\)",lambda m:m[0] if m[1] in KEEP-{"gap"} else T[m[1]],s)
        if u==s:return s
        s=u
def norm(s):
    s=re.sub(r"\s+"," ",s); s=re.sub(r"\s*([{};:,()>])\s*",r"\1",s)
    s=re.sub(r"(?<![\d])0\.(\d)",r".\1",s); s=re.sub(r"(\.\d*?)0+(?=[^\d.%])",lambda m:m[1] if m[1]!="." else m[0],s)
    s=s.replace("#ffffff","#fff"); return s.replace("}","}\n").strip().split("\n")
o=nc(old).replace("--gap:clamp(8px,1.7vh,16px);","").replace("var(--gap)","clamp(8px,1.7vh,16px)")
a=norm(o); b=norm(sub(nc(new).replace("@import url(tokens.css);","")))
d=[x for x in difflib.unified_diff(a,b,lineterm="",n=0) if x[0] in "+-" and x[:3] not in ("+++","---")]
print(len(a),"rules before,",len(b),"after; lines that differ:"); print("\n".join(d))
