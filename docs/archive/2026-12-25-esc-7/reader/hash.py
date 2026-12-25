import json,hashlib,os,subprocess
l=json.load(open('/home/user/esc/lib/lock.json'))['files']
d={}
for r,_,fs in os.walk('toolkit/ui'):
  for f in fs:
    p=os.path.join(r,f); d.setdefault(hashlib.sha256(open(p,'rb').read()).hexdigest(),p)
for f,h in l.items():
  a=hashlib.sha256(open('/home/user/esc/lib/'+f,'rb').read()).hexdigest()
  if a!=h or h not in d: print(f, a==h, d.get(h))
