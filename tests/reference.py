"""Independent impact ODE, quadrature and exhaustive legal permutation oracle."""
import json
import subprocess
from itertools import permutations
import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq

study=json.loads(subprocess.check_output(['node','src/cli.js']))
s=study['settings']
m=s['mass']
def impact(speed, stiffness):
    def ode(t,z):
        x,v,loss=z
        elastic=stiffness*max(x,0)**1.5
        return v,-elastic*(1+s['alpha']*v)/m,elastic*s['alpha']*v*v
    def separation(t,z):
        return z[0]
    separation.terminal=True
    separation.direction=-1
    sol=solve_ivp(ode,(0,.3),(0,speed,0),events=separation,method='DOP853',
                  rtol=2e-12,atol=2e-14,max_step=.0001)
    assert sol.status==1
    x,v,heat=sol.y_events[0][0]
    assert abs(heat-m*(speed**2-v**2)/2)<1e-8
    return heat,-v/speed,sol.t[-1]

ref=np.array([[impact(v,k) for v in s['speeds']] for k in (2e6,8e6)])
err=np.abs(ref[:,:,:2]-np.array([[p['heat'],p['restitution']] for p in study['pulses']])).max(axis=(0,1))
assert err[0]<1e-7 and err[1]<1e-8
n=len(s['speeds'])
orders=[p for p in permutations(range(n)) if all(p.index(i)<p.index(j) for i,j in s['before'])]
pulses=ref[0,:,0][orders]/s['capacity']
def exhaustive(dwell):
    q=np.exp(-dwell/s['tau'])
    cold=np.zeros_like(pulses)
    for j in range(n):
        cold[:,j]=pulses[:,j]+(q*cold[:,j-1] if j else 0)
    start=cold[:,-1]/(1-q**n)
    decay=q**np.arange(1,n+1)
    fixed=cold+start[:,None]*decay
    return float((cold+start.max()*decay).max()),float(fixed.max()),float(fixed[0].max())
peak,fixed,nominal=exhaustive(s['dwell'])
minimum=brentq(lambda t:exhaustive(t)[0]-s['limit'],.1,40)
assert nominal<=fixed<s['limit']<peak
assert abs(peak-study['peak'])<1e-7 and abs(nominal-study['nominalPeak'])<1e-7
assert abs(minimum-study['minimum'])<2e-8
print(json.dumps(dict(orders=len(orders),impacts=int(ref.shape[0]*n),max_contact_s=float(ref[:,:,2].max()),
  max_heat_error_J=err[0],max_restitution_error=err[1],worst_fixed_K=fixed,nominal_K=nominal,
  switching_K=peak,error_K=abs(peak-study['peak']),minimum_s=minimum,error_s=abs(minimum-study['minimum'])),indent=2))
