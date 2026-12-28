"""Gera src/clips.js com captura de movimento real (CMU Graphics Lab, uso livre).

Dados: git clone de github.com/una-dinosauria/cmu-mocap (pasta em CMU_MOCAP).
"""
import base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from bvh import Bvh

ROOT = os.environ.get('CMU_MOCAP', '/home/user/una-dinosauria/cmu-mocap') + '/data/'
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'clips.js')
FPS = 40
BONES = ['hips', 'torso', 'chest', 'neck', 'head', 'shL', 'elL', 'haL', 'shR', 'elR', 'haR', 'hipL', 'knL', 'ftL', 'hipR', 'knR', 'ftR']
PARENT = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15]
SOURCE = ['Hips', 'LowerBack', 'Spine1', 'Neck1', 'Head', 'LeftArm', 'LeftForeArm', 'LeftHand', 'RightArm', 'RightForeArm', 'RightHand',
          'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'RightUpLeg', 'RightLeg', 'RightFoot']
MINE = {'shL': (.13, -1, 0), 'elL': (.03, -1, 0), 'haL': (.03, -1, 0), 'shR': (-.13, -1, 0), 'elR': (-.03, -1, 0), 'haR': (-.03, -1, 0),
        'hipL': (.03, -1, 0), 'knL': (0, -1, 0), 'hipR': (-.03, -1, 0), 'knR': (0, -1, 0)}
CHILD = {'shL': 'LeftForeArm', 'elL': 'LeftHand', 'shR': 'RightForeArm', 'elR': 'RightHand', 'hipL': 'LeftLeg', 'knL': 'LeftFoot', 'hipR': 'RightLeg', 'knR': 'RightFoot'}

def unit(v): v = np.asarray(v, float); return v / np.linalg.norm(v)
def align(a, b):
    a, b = unit(a), unit(b); c = np.cross(a, b); d = a @ b
    K = np.array([[0, -c[2], c[1]], [c[2], 0, -c[0]], [-c[1], c[0], 0]])
    return np.eye(3) + K + K @ K / (1 + d)
def yaw(v): return np.arctan2(v[..., 0], v[..., 2])
def turn(a):
    c, s, z, o = np.cos(a), np.sin(a), np.zeros_like(a), np.ones_like(a)
    return np.moveaxis(np.array([[c, z, s], [z, o, z], [-s, z, c]]), (0, 1), (-2, -1))
def quat(R):
    out = []
    for m in R.reshape(-1, 3, 3):
        K = np.array([[m[0,0]-m[1,1]-m[2,2], 0, 0, 0], [m[0,1]+m[1,0], m[1,1]-m[0,0]-m[2,2], 0, 0],
                      [m[0,2]+m[2,0], m[1,2]+m[2,1], m[2,2]-m[0,0]-m[1,1], 0], [m[2,1]-m[1,2], m[0,2]-m[2,0], m[1,0]-m[0,1], m[0,0]+m[1,1]+m[2,2]]])
        w, v = np.linalg.eigh(K); out.append(v[:, -1])
    return np.array(out).reshape(R.shape[:-2] + (4,))

cache = {}
class Take:
    def __init__(self, name):
        b = self.b = Bvh(ROOT + '%03d/%s.bvh' % (int(name.split('_')[0]), name))
        self.step = round(1 / b.dt / FPS)
        self.leg = sum(np.linalg.norm(b.offset[b.i(n)]) for n in ('LeftLeg', 'LeftFoot'))
        self.hips = b.pos('Hips') / self.leg
        toes = np.concatenate([b.pos(n)[:, 1] for n in ('LeftToeBase', 'RightToeBase')]) / self.leg
        self.floor = np.percentile(toes, 2)
        W = np.zeros((b.n, len(BONES), 3, 3))
        for k, (bone, src) in enumerate(zip(BONES, SOURCE)):
            fix = np.eye(3)
            if bone in MINE:
                rest = b.offset[b.i(CHILD[bone])] if bone in CHILD else ((1, 0, 0) if bone.endswith('L') else (-1, 0, 0))
                fix = align(MINE[bone], rest)
            W[:, k] = b.rot(src) @ fix
        self.W = W
        self.side = yaw(np.cross(b.pos('LeftUpLeg') - b.pos('RightUpLeg'), [0, 1, 0]))  # para onde o quadril aponta
    def strike_yaw(self, bone, at, root='Arm'):
        s = 'Left' if bone[0] == 'L' else 'Right'
        d = self.b.pos(s + ('Hand' if root == 'Arm' else 'Foot'))[at] - self.b.pos('Hips')[at]
        return yaw(d)
    def cut(self, a, z, heading):
        """Trecho [a, z) já virado para +z e sem deslocamento no chão."""
        idx = np.arange(a, z, self.step)
        T = turn(-np.broadcast_to(np.asarray(heading, float), (len(idx),)))
        W = T[:, None] @ self.W[idx]
        L = np.array([W[:, k] if p < 0 else np.swapaxes(W[:, p], -1, -2) @ W[:, k] for k, p in enumerate(PARENT)]).swapaxes(0, 1)
        h = np.einsum('nij,nj->ni', T, self.hips[idx] - self.hips[idx[0]] * [1, 0, 1] - [0, self.floor, 0])
        return quat(L), h

def take(n):
    if n not in cache: cache[n] = Take(n)
    return cache[n]

clips = {}
def store(name, q, h, **extra):
    for k in range(q.shape[1]):
        for i in range(1, len(q)):
            if q[i, k] @ q[i - 1, k] < 0: q[i, k] *= -1
    clips[name] = {'n': len(q), 'q': base64.b64encode(np.round(q * 32767).astype('<i2').tobytes()).decode(),
                   'h': np.round(h, 3).ravel().tolist(), **extra}
    print(f'{name:9} {len(q) / FPS:.2f}s', extra)

def strike(name, src, bone, at, before, after, root='Arm'):
    t = take(src); a, z = at - int(before * 120), at + int(after * 120)
    q, h = t.cut(a, z, t.strike_yaw(bone, at, root))
    # tira o avanço no chão (quem move é o jogo), deixando só o balanço
    drift = np.linspace(0, 1, len(h))[:, None] * (h[-1] - h[0]) * [1, 0, 1]
    store(name, q, h - drift - (h[0] * [1, 0, 1]), hit=before)

BOXING = {'14_01': [('L', 992), ('R', 960), ('L', 1833), ('R', 1878), ('R', 2605)], '14_02': [('L', 750), ('L', 1594), ('R', 680), ('R', 2518), ('L', 3503)],
          '14_03': [('L', 833), ('R', 860), ('R', 1154), ('L', 1127)], '13_17': [('R', 241), ('R', 1066), ('R', 3363)], '13_18': [('R', 1231), ('R', 1443)]}

def loops():
    """Procura sozinho os melhores trechos que repetem sem emenda: parado, frente, trás e lados."""
    want = {'idle': (0, 0), 'fwd': (0, 1), 'back': (0, -1), 'left': (1, 0), 'right': (-1, 0)}
    best = {k: (9e9,) for k in want}
    for src, hits in BOXING.items():
        t = take(src); b = t.b; s = t.step
        off = np.angle(np.mean([np.exp(1j * (t.strike_yaw(S, at) - t.side[at])) for S, at in hits]))
        smooth = np.convolve(np.pad(np.unwrap(t.side), 60, 'edge'), np.ones(121) / 121, 'valid')
        face = smooth + off
        idx = np.arange(0, b.n, s); T = turn(-face[idx])
        names = ['LeftHand', 'RightHand', 'LeftFoot', 'RightFoot', 'LeftLeg', 'RightLeg', 'Head', 'LeftForeArm', 'RightForeArm']
        X = np.stack([np.einsum('nij,nj->ni', T, b.pos(n)[idx] / t.leg - t.hips[idx] * [1, 0, 1]) for n in names], 1)
        V = np.gradient(X, axis=0) * 3
        F = np.concatenate([X, V], 1).reshape(len(idx), -1)
        vel = np.einsum('nij,nj->ni', T, np.gradient(t.hips, axis=0)[idx] * 120)
        chest = np.angle(np.exp(1j * (yaw(t.W[idx, 2, :, 2]) - face[idx])))  # giro do peito em relação ao rival
        stance = np.abs(X[:, 2, 2] - X[:, 3, 2])
        ext = np.maximum(X[:, 0, 2], X[:, 1, 2]); high = np.minimum(X[:, 0, 1], X[:, 1, 1]) - t.floor
        for n in range(int(.45 * FPS), int(1.5 * FPS), 2):
            d = np.linalg.norm(F[n:] - F[:-n], axis=1)
            cv = np.concatenate([[np.zeros(3)], np.cumsum(vel, 0)]); mean = (cv[n:-1] - cv[:-n - 1]) / n
            for i in np.argsort(d)[:400]:
                if ext[i:i + n].max() > .82 or high[i:i + n].min() < 1.15: continue  # soco no meio ou mãos baixas
                spin = abs(face[idx[i + n]] - face[idx[i]])
                for k, (x, z) in want.items():
                    if k == 'idle':
                        c = chest[i:i + n]
                        if np.abs(c).max() > 1.0 or stance[i:i + n].min() < .3 or n < .7 * FPS: continue
                        sc = d[i] + np.hypot(mean[i][0], mean[i][2]) * 2 + spin + np.ptp(c) * 1.2 + np.ptp(t.hips[idx[i]:idx[i + n], 1])
                    else:
                        along = mean[i][0] * x + mean[i][2] * z; across = abs(mean[i][0] * z) + abs(mean[i][2] * x)
                        if along < .45: continue
                        sc = d[i] - min(along, 1.2) * .5 + across * .7 + spin * .5
                    if sc < best[k][0]: best[k] = (sc, src, int(idx[i]), int(idx[i + n]), d[i], np.round(mean[i], 2), face)
    for k, (sc, src, a, z, d, v, face) in best.items() if all(len(b) > 1 for b in best.values()) else [(k, b) for k, b in best.items() if len(b) > 1]:
        t = take(src); idx = np.arange(a, z, t.step); extra = int(.2 * FPS)
        # os últimos instantes se fundem com o que vinha antes do começo
        q, h = t.cut(a, z, face[idx]); lead = np.arange(a - extra * t.step, a, t.step)
        q0, h0 = t.cut(lead[0], a, face[lead]) if lead[0] >= 0 else (None, None)
        drift = np.linspace(0, 1, len(h), endpoint=False)[:, None] * (h[-1] - h[0]) * [1, 0, 1]
        h = h - drift; h[:, [0, 2]] -= h[:, [0, 2]].mean(0)
        if q0 is not None:
            m = len(q0)
            for j in range(m):
                w = (j + 1) / (m + 1); w = w * w * (3 - 2 * w); i = len(q) - m + j
                sg = np.sign((q[i] * q0[j]).sum(-1, keepdims=True)); q[i] = q[i] * (1 - w) + q0[j] * sg * w
                q[i] /= np.linalg.norm(q[i], axis=-1, keepdims=True)
                h[i, 1] = h[i, 1] * (1 - w) + h0[j, 1] * w
        store(k, q, h, loop=1, speed=round(float(np.hypot(v[0], v[2])), 2), src=f'{src}:{a}', erro=round(float(d), 2))

strike('jab', '14_02', 'L', 750, .22, .34)
strike('cross', '14_02', 'R', 786, .20, .42)
strike('hook', '14_01', 'L', 2920, .26, .40)
strike('kick', '135_07', 'R', 118, .45, .55, 'Foot')
strike('lunge', '135_09', 'R', 303, .40, .50)
t = take('90_18')
store('fall', *t.cut(60, t.b.n, t.side[60]))
loops()
def run(src):
    t = take(src); b = t.b; mid = b.n // 2; s = t.step
    face = float(yaw(t.hips[min(b.n - 1, mid + 40)] - t.hips[max(0, mid - 40)]))
    T = turn(np.array([-face]))[0]
    F = np.stack([(b.pos(n) / t.leg - t.hips * [1, 0, 1]) @ T.T for n in ('LeftFoot', 'RightFoot', 'LeftHand', 'RightHand', 'LeftLeg', 'RightLeg')], 1).reshape(b.n, -1)
    a, n = min(((a, n) for a in range(4, b.n - 100) for n in range(64, 100) if a + n < b.n - 2),
               key=lambda p: np.linalg.norm(F[p[0]] - F[p[0] + p[1]]) + np.linalg.norm(F[p[0] - 3] - F[p[0] + p[1] - 3]))
    q, h = t.cut(a, a + n, face)
    v = np.linalg.norm((t.hips[a + n] - t.hips[a]) * [1, 0, 1]) / n * 120
    h = h - np.linspace(0, 1, len(h), endpoint=False)[:, None] * (t.hips[a + n] - t.hips[a]) @ T.T * [1, 0, 1]
    h[:, [0, 2]] -= h[:, [0, 2]].mean(0)
    store('run', q, h, loop=1, speed=round(float(v), 2), src=src)
run('09_01')
with open(OUT, 'w') as f:
    f.write('// Gerado por tools/gerar_movimentos.py; não editar à mão.\nexport const FPS = %d;\nexport default ' % FPS + json.dumps(clips, separators=(',', ':')) + ';\n')
print(os.path.getsize(OUT) // 1024, 'kB')
