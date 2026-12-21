"""Incursion physics: two Earths falling together from rest under Newtonian gravity alone. Prints every number used in SCRIPT.md.
    python3 physics.py"""
import math
G=6.674e-11; M=5.972e24; R=6.371e6; GM=G*M; g=GM/R**2
Mtot=2*M; mu=M/2
# find start separation r0 (from rest) so that contact (d=2R) happens at exactly 8 h
def tcontact(r0,dt=1.0):
    d=r0; v=0; t=0
    while d>2*R:
        a=-G*Mtot/d**2; v+=a*dt; d+=v*dt; t+=dt
    return t,-v
lo,hi=3e7,2e8
for _ in range(40):
    mid=(lo+hi)/2
    t,_=tcontact(mid,5)
    if t<8*3600: lo=mid
    else: hi=mid
r0=(lo+hi)/2; t,v=tcontact(r0,1)
print("r0 km",r0/1e3,"t h",t/3600,"v_rel km/s",v/1e3)
print("r0 in Earth widths",r0/(2*R),"in Moon dist",r0/3.844e8, "vs GEO radius 42164 km", r0/4.2164e7)
KE=0.5*mu*v**2; Ub=3/5*G*M**2/R
print("KE J %.3g"%KE, "binding uniform 3/5 %.3g"%Ub, "real binding 2.49e32? ratio", KE/2.49e32)
print("Chicxulub 100Mt-million=4.184e23 ratio %.3g"%(KE/4.184e23))
print("Sun output days",KE/3.828e26/86400)
nukes=2.5e3*4.184e15; print("nukes 2500Mt J %.3g"%nukes, "binding/nukes %.3g"%(2.49e32/nukes))
# time from Moon distance from rest
t2,v2=tcontact(3.844e8,5); print("from Moon distance: days",t2/86400, "v",v2)
# timeline per hour
d=r0; v=0; t=0; dt=0.5; marks=list(range(0,8*3600+1,3600)); out=[]
extra=[7.5*3600,7.75*3600,7.9*3600]
allm=sorted(marks+extra)
i=0
while d>2*R:
    if i<len(allm) and t>=allm[i]:
        ang=2*math.degrees(math.asin(R/d)); moonang=0.518
        tide=81.3*(3.844e8/d)**3
        bright=43*(3.844e8/d)**2  # approx full-Earth from Moon ~43x full moon (full phase)
        # weight on facing side
        w=g-(GM/(d-R)**2-GM/d**2)
        print(f"t={t/3600:5.2f}h gap={(d-2*R)/1e3:8.0f}km d={d/1e3:8.0f}km ang={ang:6.2f}deg ({ang/moonang:5.1f}x moon) tidalpull={tide:10.0f}x moon bright~{bright:8.0f}x fullmoon weight={w/g*100:5.1f}% speed={-v/1e3:5.2f}km/s")
        i+=1
    a=-G*Mtot/d**2; v+=a*dt; d+=v*dt; t+=dt
print("contact at",t/3600,"h, w at contact", (g-(GM/R**2-GM/(2*R)**2))/g)
# when does the other Earth fill half the sky (90deg)?
print('---surface view')
d=r0; v=0; t=0; dt=0.1; T_end=None
rows=[]
while d>2*R:
    rows.append((t,d,-v)); a=-G*Mtot/d**2; v+=a*dt; d+=v*dt; t+=dt
T_end=t
for back in [3600,1800,900,600,300,120,60,30,10]:
    tt=T_end-back; r=min(rows,key=lambda x:abs(x[0]-tt)); d=r[1]
    ang=2*math.degrees(math.asin(min(1,R/(d-R))))
    print(f"{back/60:6.1f} min before: gap {(d-2*R)/1e3:7.0f} km, speed {r[2]/1e3:5.2f} km/s, surface-view width {ang:5.1f} deg, weight {(g-(GM/(d-R)**2-GM/d**2))/g*100:5.1f}%")
d=r0;print("start surface view deg",2*math.degrees(math.asin(R/(d-R))), "x moon", 2*math.degrees(math.asin(R/(d-R)))/0.518)
# melt energy rough: 2 Earths, cp~1000 J/kgK, dT~1500 K + latent 4e5
melt=2*M*(1000*1500+4e5); print("melt both %.2g"%melt, "KE/melt", 1.58e32/melt)
print("Tsar 50Mt J",50*4.184e15, "binding/Tsar %.3g"%(2.49e32/(50*4.184e15)))
print("Hiroshima 15kt per second? KE/(15kt)",1.58e32/(15e3*4.184e9))
