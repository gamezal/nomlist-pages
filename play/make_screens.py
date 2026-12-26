from PIL import Image, ImageDraw
import numpy as np, os
from scipy.ndimage import label, gaussian_filter1d
O='/home/user/nomlist-pages/play/screens-1.4.0'; os.makedirs(O,exist_ok=True)
for l in 'en ru de fr es pt it pl ro'.split():
  for i in range(1,9):
    a=np.asarray(Image.open(f'as/store/screenshots/{l}-{9 if (l,i)==("ru",6) else i}.png').convert('RGB')).astype(float)
    holes=[]
    for cx,cy in ([] if i==4 else [(469,678),(847,1691)] if i==2 else [(660,706)]):
      lab,_=label(a.max(2)<14); k=lab[cy,cx]; assert k
      ys,xs=np.where(lab==k); x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
      assert 200<x1-x0<310 and 60<y1-y0<100,(l,i,x0,x1,y0,y1)
      m=5; x0-=m;x1+=m;y0-=m;y1+=m
      L=a[y0:y1+1,x0-4:x0].mean(1); R=a[y0:y1+1,x1+1:x1+5].mean(1)
      t=np.linspace(0,1,x1-x0+1)[None,:,None]
      a[y0:y1+1,x0:x1+1]=L[:,None]*(1-t)+R[:,None]*t
      holes.append(((x0+x1)/2,(y0+y1)/2,(y1-y0)*.31))
    p=147
    # край плавно переходит в чистый фон (без тени телефона): берём светлую из двух сторон
    el,er=[gaussian_filter1d(c.mean(1),25,axis=0,mode='nearest') for c in (a[:,:3],a[:,-3:])]
    cl=gaussian_filter1d(np.maximum(el,er),60,axis=0,mode='nearest')
    t=np.linspace(0,1,p); t=(t*t*(3-2*t))[None,:,None]
    pad=lambda e:e[:,None]*(1-t)+cl[:,None]*t
    b=np.concatenate([pad(el)[:,::-1],a,pad(er)],1)
    im=Image.fromarray(b.round().clip(0,255).astype('uint8'))
    for x,y,r in holes:
      s=4; w=int(r*2+12); t=Image.new('L',(w*s,w*s)); ImageDraw.Draw(t).ellipse([6*s,6*s,(w-6)*s,(w-6)*s],fill=255); t=t.resize((w,w),3)
      im.paste((8,8,10),(round(x+p-w/2),round(y-w/2)),t)
    im.resize((1440,2560),Image.LANCZOS).save(f'{O}/{l}-{i}.jpg',quality=93,subsampling=0)
