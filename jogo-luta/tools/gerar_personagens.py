"""Gera src/models.js: corpos do MakeHuman (dados CC0 do MPFB) vestidos e prontos para animar.

Precisa de numpy e dos dados do MPFB em ~/mpfb2 (git clone de github.com/makehumancommunity/mpfb2).
Uso: python3 tools/gerar_personagens.py
"""
import base64, gzip, json, math, os
import numpy as np

D = os.path.expanduser(os.environ.get('MPFB_DATA', '~/mpfb2/src/mpfb/data')) + '/'
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'models.js')

BASE, FACES, group = [], {}, None
for line in open(D + '3dobjs/base.obj'):
    if line.startswith('v '): BASE.append([float(a) for a in line.split()[1:4]])
    elif line.startswith('g '): group = line.split()[1]
    elif line.startswith('f '): FACES.setdefault(group, []).append([int(a.split('/')[0]) - 1 for a in line.split()[1:]])
BASE = np.array(BASE)
rig = json.load(open(D + 'rigs/standard/rig.game_engine.json'))
rig = rig.get('bones', rig)
WEIGHTS = json.load(open(D + 'rigs/standard/weights.game_engine.json'))['weights']

BONES = ['hips', 'torso', 'chest', 'neck', 'head', 'shL', 'elL', 'haL', 'shR', 'elR', 'haR', 'hipL', 'knL', 'ftL', 'hipR', 'knR', 'ftR']
PARENT = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15]

def bone_of(name):
    s = 'L' if name.endswith('_l') else 'R'
    if name in ('Root', 'pelvis'): return 'hips'
    if name == 'spine_01': return 'torso'
    if name.startswith(('spine', 'clavicle')): return 'chest'
    if name.startswith('neck'): return 'neck'
    if name == 'head': return 'head'
    if name.startswith('upperarm'): return 'sh' + s
    if name.startswith('thigh'): return 'hip' + s
    if name.startswith('calf'): return 'kn' + s
    if name.startswith(('foot', 'ball')): return 'ft' + s
    if name.startswith('lowerarm'): return 'el' + s
    return 'ha' + s

def lin(h):
    return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])

def unit(v):
    return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)

def rotation(axis, angle):
    x, y, z = unit(np.array(axis, float)); c, s = math.cos(angle), math.sin(angle); t = 1 - c
    return np.array([[t*x*x+c, t*x*y-s*z, t*x*z+s*y], [t*x*y+s*z, t*y*y+c, t*y*z-s*x], [t*x*z-s*y, t*y*z+s*x, t*z*z+c]])

def align(a, b):
    a, b = unit(a), unit(b); axis = np.cross(a, b)
    if np.linalg.norm(axis) < 1e-6: return np.eye(3)
    return rotation(axis, math.acos(max(-1, min(1, a @ b))))

def target(V, name, w):
    path = D + 'targets/' + name + '.target.gz'
    for line in gzip.open(path, 'rt'):
        p = line.split()
        if len(p) == 4 and p[0].isdigit(): V[int(p[0])] += w * np.array([float(a) for a in p[1:]])

def touched(name):
    d = np.zeros(len(BASE))
    for line in gzip.open(D + 'targets/' + name + '.target.gz', 'rt'):
        p = line.split()
        if len(p) == 4 and p[0].isdigit(): d[int(p[0])] = np.linalg.norm([float(a) for a in p[1:]])
    return d / d.max()

def joint(V, cube):
    return V[sorted({i for f in FACES[cube] for i in f})].mean(0)

def normals(V, faces):
    N = np.zeros_like(V)
    for f in faces:
        p = V[f]
        n = np.cross(p[2] - p[0], p[3] - p[1]) if len(f) == 4 else np.cross(p[1] - p[0], p[2] - p[0])
        N[f] += n
    return unit(N)

class Body:
    """Corpo com o formato pedido, braços e pernas retos para baixo e mãos fechadas, em metros."""
    def __init__(self, shape):
        V = BASE.copy()
        for n, w in shape.items():
            sides = [n.replace('?', s) for s in 'lr'] if '?' in n else [n]
            for one in sides: target(V, one, w)
        n = len(V)
        W = {k: np.zeros(n) for k in WEIGHTS}
        for k, pairs in WEIGHTS.items():
            for i, w in pairs: W[k][i] = w
        total = sum(W.values()); total[total == 0] = 1
        for k in W: W[k] = W[k] / total
        head = {k: joint(V, rig[k]['head']['cube_name']) for k in rig}
        tail = {k: joint(V, rig[k]['tail']['cube_name']) for k in rig if 'cube_name' in rig[k]['tail']}
        # aplica rotações em cadeia, misturando pelos pesos (como o esqueleto faria)
        def turn(P, bones, pivot, R):
            w = sum(W[b] for b in bones)[:, None]
            return P + w * ((P - pivot) @ R.T + pivot - P)
        P = V.copy()
        for s, S, sx in (('l', 'L', 1), ('r', 'R', -1)):
            knuckles = head['index_01_' + s] - head['pinky_01_' + s]
            palm = unit(np.cross(head['index_01_' + s] - head['hand_' + s], head['pinky_01_' + s] - head['hand_' + s]) * sx)
            for finger in ('index', 'middle', 'ring', 'pinky'):
                chain = [f'{finger}_0{k}_{s}' for k in (3, 2, 1)]
                angle = 1.25
                for depth, bone in enumerate(chain):
                    d = unit(tail[bone] - head[bone])
                    axis = np.cross(d, palm if palm[1] < 0 else -palm)
                    P = turn(P, chain[:depth + 1], head[bone], rotation(axis, angle))
            thumb = [f'thumb_0{k}_{s}' for k in (1, 2, 3)]
            base = head[thumb[0]]
            aim = (head['index_02_' + s] + head['middle_02_' + s]) / 2 + palm * (0.25 if palm[1] < 0 else -0.25)
            P = turn(P, thumb, base, align(tail[thumb[-1]] - base, aim - base))
            arm = [k for k in WEIGHTS if k.endswith('_' + s) and k.startswith(('upperarm', 'lowerarm', 'hand', 'index', 'middle', 'ring', 'pinky', 'thumb'))]
            fore = [k for k in arm if not k.startswith('upperarm')]
            sh, el, wr = head['upperarm_' + s], head['lowerarm_' + s], head['hand_' + s]
            R1 = align(el - sh, np.array([sx * 0.13, -1, 0]))
            P = turn(P, arm, sh, R1)
            el2, wr2 = (el - sh) @ R1.T + sh, (wr - sh) @ R1.T + sh
            R2 = align(wr2 - el2, np.array([sx * 0.03, -1, 0]))
            P = turn(P, fore, el2, R2)
            head['lowerarm_' + s] = el2
            head['hand_' + s] = (wr2 - el2) @ R2.T + el2
            leg = [f'thigh_{s}', f'calf_{s}', f'foot_{s}', f'ball_{s}']
            hp, kn, an = head['thigh_' + s], head['calf_' + s], head['foot_' + s]
            R3 = align(kn - hp, np.array([sx * 0.03, -1, 0]))
            P = turn(P, leg, hp, R3)
            kn2, an2 = (kn - hp) @ R3.T + hp, (an - hp) @ R3.T + hp
            R4 = align(an2 - kn2, np.array([0, -1, 0]))
            P = turn(P, leg[1:], kn2, R4)
            head['calf_' + s] = kn2
            head['foot_' + s] = (an2 - kn2) @ R4.T + kn2
        body = sorted({i for f in FACES['body'] for i in f})
        floor = P[body, 1].min()
        scale = 1.8 / (P[body, 1].max() - floor)
        self.tf = lambda p: (p - np.array([0, floor, 0])) * scale
        self.V = self.tf(P)
        self.scale = scale
        src = {'hips': 'pelvis', 'torso': 'spine_01', 'chest': 'spine_02', 'neck': 'neck_01', 'head': 'head',
               'shL': 'upperarm_l', 'elL': 'lowerarm_l', 'haL': 'hand_l', 'haR': 'hand_r', 'ftL': 'foot_l', 'ftR': 'foot_r', 'shR': 'upperarm_r', 'elR': 'lowerarm_r',
               'hipL': 'thigh_l', 'knL': 'calf_l', 'hipR': 'thigh_r', 'knR': 'calf_r'}
        self.joints = np.array([self.tf(head[src[b]]) for b in BONES])
        self.joints[0, 1] = (self.joint_pos('hipL')[1] + self.joint_pos('hipR')[1]) / 2 + 0.03
        S = np.zeros((n, len(BONES)))
        for k, w in W.items(): S[:, BONES.index(bone_of(k))] += w
        # vértices de apoio (saia, roupa) copiam o peso do vértice do corpo mais próximo
        bare = np.where(S.sum(1) < 0.5)[0]
        for i in bare:
            S[i] = S[body[int(np.argmin(((V[body] - V[i]) ** 2).sum(1)))]]
        self.S = S
        self.N = normals(self.V, FACES['body'] + FACES['helper-skirt'])
        self.raw = V

    def joint_pos(self, name):
        return self.joints[BONES.index(name)]

class Piece:
    """Malha em triângulos com cor e pesos por vértice."""
    def __init__(self, pos, tri, col, skin):
        self.pos, self.tri, self.col, self.skin = np.asarray(pos, float), [list(t) for t in tri], np.asarray(col, float), np.asarray(skin, float)

    @staticmethod
    def shell(body, faces, color, offset=0.0, smooth=0):
        ids = sorted({i for f in faces for i in f}); back = {v: k for k, v in enumerate(ids)}
        tri = []
        for f in faces:
            q = [back[i] for i in f]
            tri += [[q[0], q[1], q[2]]] + ([[q[0], q[2], q[3]]] if len(q) == 4 else [])
        pos = body.V[ids].copy()
        if smooth:
            near = [set() for _ in ids]
            for a, b, c in tri:
                near[a] |= {b, c}; near[b] |= {a, c}; near[c] |= {a, b}
            for _ in range(smooth):
                pos = np.array([pos[i] * 0.45 + pos[list(near[i])].mean(0) * 0.55 if near[i] else pos[i] for i in range(len(pos))])
        pos = pos + body.N[ids] * offset
        col = np.tile(color, (len(ids), 1))
        return Piece(pos, tri, col, body.S[ids])

    def split(self):
        """Divide cada triângulo em quatro, para recortes pequenos saírem lisos."""
        pos, col, skin, cache, tri = list(self.pos), list(self.col), list(self.skin), {}, []
        def mid(a, b):
            key = (min(a, b), max(a, b))
            if key not in cache:
                cache[key] = len(pos)
                pos.append((pos[a] + pos[b]) / 2); col.append((col[a] + col[b]) / 2); skin.append((skin[a] + skin[b]) / 2)
            return cache[key]
        for a, b, c in self.tri:
            ab, bc, ca = mid(a, b), mid(b, c), mid(c, a)
            tri += [[a, ab, ca], [ab, b, bc], [ca, bc, c], [ab, bc, ca]]
        return Piece(pos, tri, col, skin)

    def clip(self, fn):
        """Mantém a parte onde fn(posições) >= 0, cortando os triângulos para a borda ficar lisa."""
        val = fn(self.pos)
        pos, col, skin = list(self.pos), list(self.col), list(self.skin)
        cache, tri = {}, []
        def cut(a, b):
            key = (min(a, b), max(a, b))
            if key not in cache:
                t = val[a] / (val[a] - val[b])
                cache[key] = len(pos)
                pos.append(pos[a] + (pos[b] - pos[a]) * t); col.append(col[a] + (col[b] - col[a]) * t); skin.append(skin[a] + (skin[b] - skin[a]) * t)
            return cache[key]
        for t in self.tri:
            poly = []
            for k in range(3):
                a, b = t[k], t[(k + 1) % 3]
                if val[a] >= 0: poly.append(a)
                if (val[a] >= 0) != (val[b] >= 0): poly.append(cut(a, b))
            tri += [[poly[0], poly[k], poly[k + 1]] for k in range(1, len(poly) - 1)]
        used = sorted({i for t in tri for i in t}); back = {v: k for k, v in enumerate(used)}
        if not used: raise ValueError('peça vazia')
        return Piece(np.array(pos)[used], [[back[i] for i in t] for t in tri], np.array(col)[used], np.array(skin)[used])

def faixa(piece, fn, lo, hi):
    """Faixa lo <= fn <= hi. São dois cortes: um só perderia faixas mais finas que os triângulos."""
    return piece.clip(lambda p: fn(p) - lo).clip(lambda p: hi - fn(p))

def lift(piece):
    """Direção para fora de cada vértice (os triângulos já vêm virados para fora)."""
    return normals(piece.pos, piece.tri)

def rigid(pos, tri, color, bone, n=None):
    skin = np.zeros((len(pos), len(BONES))); skin[:, BONES.index(bone)] = 1
    return Piece(pos, tri, np.tile(color, (len(pos), 1)), skin)

def ellipsoid(center, radii, color, bone, axes=None, nu=12, nv=8):
    axes = np.eye(3) if axes is None else axes
    pos, tri = [], []
    for j in range(nv + 1):
        a = math.pi * j / nv
        for i in range(nu):
            b = 2 * math.pi * i / nu
            d = np.array([math.sin(a) * math.cos(b), math.cos(a), math.sin(a) * math.sin(b)])
            pos.append(center + axes @ (d * radii))
    for j in range(nv):
        for i in range(nu):
            k, k2 = j * nu + i, j * nu + (i + 1) % nu
            tri += [[k, k2, k + nu], [k2, k2 + nu, k + nu]]
    return rigid(pos, tri, color, bone)

def make(shape, kind):
    b = Body(shape)
    V, J = b.V, b.joint_pos
    body = FACES['body']
    pieces = {'skin': [], 'cloth': [], 'metal': [], 'hair': [], 'eyes': []}
    eyes = [b.V[sorted({i for f in FACES[f'helper-{s}-eye'] for i in f})].mean(0) for s in 'lr']
    ey = (eyes[0][1] + eyes[1][1]) / 2
    front = max(eyes[0][2], eyes[1][2])
    neck_y, head_c = J('neck')[1], J('head')
    top = V[sorted({i for f in body for i in f}), 1].max()

    # pele
    tone = lin('dca67c') if kind == 'caesar' else lin('b57a52')
    skin = Piece.shell(b, body, tone)
    def blob(c, r): return np.exp(-(((skin.pos - c) / r) ** 2).sum(1))[:, None]
    def paint(w, c): skin.col = skin.col * (1 - np.clip(w, 0, 1)) + c * np.clip(w, 0, 1)
    for sx in (-1, 1):
        paint(0.45 * blob(np.array([sx * 0.048, ey - 0.042, front]), np.array([0.026, 0.02, 0.05])), lin('c4705c'))
        paint(0.45 * blob(np.array([sx * 0.033, ey + 0.002, front]), np.array([0.026, 0.015, 0.035])), lin('a06a52'))
    paint(0.3 * blob(np.array([0, ey - 0.098, front - 0.01]), np.array([0.065, 0.035, 0.06])), lin('7d6a64'))
    lips = np.maximum(touched('mouth/mouth-lowerlip-volume-incr'), touched('mouth/mouth-upperlip-volume-incr'))
    ids = sorted({i for f in body for i in f})
    mouth_front = skin.pos[:, 2] > front - 0.03
    paint((np.clip((lips[ids] - 0.22) * 2.6, 0, 1) * mouth_front)[:, None] * 0.85, lin('a5574c'))
    pieces['skin'].append(skin)

    # olhos
    for e in eyes:
        R = 0.146 * b.scale
        ball = ellipsoid(e, np.array([R, R, R]), lin('e6dbd4'), 'head', np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]]), nu=20, nv=28)
        ang = np.arccos(np.clip((ball.pos - e)[:, 2] / R, -1, 1))
        ball.col[ang < 0.47] = lin('4a2c1a'); ball.col[ang < 0.2] = lin('0a0605')
        pieces['eyes'].append(ball)

    face = [f for f in body if V[f, 1].mean() > neck_y]
    # sobrancelhas: faixa em arco acima de cada olho
    for e in eyes:
        sx = 1 if e[0] > 0 else -1
        t = lambda p, sx=sx: np.clip((p[:, 0] * sx - 0.010) / 0.055, 0, 1)
        line = lambda p, t=t: p[:, 1] - (ey + 0.021 + 0.008 * np.sin(t(p) * 2.4))
        half = lambda p, t=t: 0.0050 - 0.0028 * t(p)
        near = [f for f in face if abs(V[f, 1].mean() - ey - 0.025) < 0.035 and V[f, 0].mean() * sx > -0.01 and V[f, 2].mean() > front - 0.05]
        brow = Piece.shell(b, near, lin('24160f'), 0.0022).split().split()
        brow = brow.clip(lambda p: line(p) + half(p)).clip(lambda p: half(p) - line(p))
        brow = brow.clip(lambda p, sx=sx: p[:, 0] * sx - 0.011).clip(lambda p, sx=sx: 0.063 - p[:, 0] * sx).clip(lambda p: p[:, 2] - front + 0.035)
        pieces['hair'].append(brow)

    centre = np.array([0, ey, head_c[2] + 0.005])
    def hairline(p):
        d = p - centre
        phi = np.abs(np.degrees(np.arctan2(d[:, 0], d[:, 2])))
        return ey + np.interp(phi, [0, 30, 50, 66, 82, 92, 108, 130, 180], [0.068, 0.070, 0.055, 0.0, 0.016, 0.02, -0.035, -0.07, -0.075])

    if kind == 'caesar':
        hair = Piece.shell(b, face, lin('2a1a12'), 0.009).clip(lambda p: p[:, 1] - hairline(p))
        d = hair.pos - centre
        phi, r = np.arctan2(d[:, 0], d[:, 2]), np.hypot(d[:, 0], d[:, 2])
        strand = np.sin(phi * 46 + r * 90) * 0.5 + np.sin(phi * 19 - hair.pos[:, 1] * 160) * 0.5
        hair.col = hair.col * (1 + 0.55 * strand[:, None])
        hair.pos = hair.pos + unit(d) * (0.0028 * strand[:, None])
        pieces['hair'].append(hair)
        # coroa de louros, aberta na testa
        skull = V[sorted({i for f in face for i in f})]
        for k in range(56):
            a = -math.pi + 2 * math.pi * (k + 0.5) / 56
            if abs(a) < 0.17: continue
            y = ey + 0.072 - 0.038 * (1 - math.cos(a)) / 2
            radial = np.array([math.sin(a), 0, math.cos(a)])
            band = skull[(np.abs(skull[:, 1] - y) < 0.014)]
            angs = np.arctan2(band[:, 0] - centre[0], band[:, 2] - centre[2])
            near = band[np.abs(np.angle(np.exp(1j * (angs - a)))) < 0.2]
            r = np.linalg.norm((near - centre)[:, [0, 2]], axis=1).max() if len(near) else 0.09
            p = np.array([centre[0], y, centre[2]]) + radial * (r + 0.015)
            along = np.array([math.cos(a), 0, -math.sin(a)]) * (-1 if a > 0 else 1)  # folhas apontam para a testa
            tilt = 0.55 if k % 2 else -0.55
            x = unit(along * math.cos(tilt) + np.array([0, 1, 0]) * math.sin(tilt))
            z = radial; yy = np.cross(z, x)
            pieces['metal'].append(ellipsoid(p + x * 0.008, np.array([0.022, 0.009, 0.0045]), lin('f3c455'), 'head', np.column_stack([x, yy, z]), nu=8, nv=5))
    else:
        helm = Piece.shell(b, face, lin('a7b0ba'), 0.018).clip(lambda p: p[:, 1] - np.maximum(hairline(p) - 0.012, ey + 0.038))
        pieces['metal'].append(helm)
        pieces['metal'].append(faixa(Piece.shell(b, face, lin('e0ab45'), 0.0205), lambda p: p[:, 1] - np.maximum(hairline(p) - 0.012, ey + 0.038), 0.0, 0.016))
        cheek = Piece.shell(b, face, lin('a7b0ba'), 0.012).clip(lambda p: np.minimum.reduce([ey + 0.04 - p[:, 1], p[:, 1] - ey + 0.085, np.abs(p[:, 0]) - 0.052, p[:, 2] - centre[2] + 0.015, centre[2] + 0.075 - p[:, 2]]))
        pieces['metal'].append(cheek)
        for k in range(15):
            a = -1.3 + k * 0.19
            d = np.array([0, math.cos(a), math.sin(a)])
            p = centre + d * np.array([0, top - ey + 0.055, 0.125])
            z = unit(np.array([0, math.cos(a), math.sin(a)])); y = np.cross(z, np.array([1.0, 0, 0]))
            pieces['cloth'].append(ellipsoid(p, np.array([0.016, 0.028, 0.055]), lin('c51f1c'), 'head', np.column_stack([[1, 0, 0], y, z]), nu=8, nv=6))

    hipy = J('hips')[1]
    knee = J('knL')[1]
    arm = lambda p: np.abs(p[:, 0]) - abs(J('shL')[0])
    elbow_y = J('elL')[1]
    arm_w = b.S[:, [BONES.index(n) for n in ('elL', 'elR', 'haL', 'haR')]].sum(1)
    trunk = [f for f in body if knee < V[f, 1].mean() < neck_y + 0.09 and arm_w[f].mean() < 0.97]

    def skirt(color, hem, offset):
        s = Piece.shell(b, FACES['helper-skirt'], color, offset).split()
        # pregas: rasas na cintura e fundas na barra
        c = np.array([0, 0, J('hips')[2]]); d = (s.pos - c) * [1, 0, 1]
        deep = np.clip((hipy - s.pos[:, 1]) / (hipy - hem), 0, 1)[:, None]
        wave = np.sin(np.arctan2(d[:, 0], d[:, 2]) * 22 + s.pos[:, 1] * 3)[:, None]
        s.pos = s.pos + unit(d) * wave * 0.011 * deep
        s.col = s.col * (1 + 0.28 * wave * (0.25 + 0.75 * deep))
        return s.clip(lambda p: p[:, 1] - hem)

    if kind == 'caesar':
        red, red2, gold = lin('b3121f'), lin('98101d'), lin('e3ad3e')
        collar = J('neck')[1] - 0.012
        def cloth_region(p):
            neck = collar - 0.16 * (p[:, 2] - J('neck')[2]) - p[:, 1]  # corte reto, um pouco mais baixo na frente
            sleeve = np.maximum(p[:, 1] - (elbow_y + 0.07), abs(J('shL')[0]) + 0.02 - np.abs(p[:, 0]))
            return np.minimum.reduce([neck, sleeve, p[:, 1] - (hipy - 0.16)])
        tunic = Piece.shell(b, trunk, red, 0.016, smooth=3).clip(cloth_region)
        near_neck = np.clip((tunic.pos[:, 1] - collar + 0.05) / 0.07, 0, 1)[:, None]
        tunic.pos -= lift(tunic) * 0.011 * near_neck  # gola justa
        pieces['cloth'].append(tunic)
        pieces['cloth'].append(skirt(red, knee + 0.05, 0.014))
        # toga atravessada sobre o ombro esquerdo, com barra dourada
        sh = J('shL')
        a, c = np.array([sh[0] - 0.05, sh[1] + 0.09]), np.array([-0.17, hipy + 0.02])
        side = unit(np.array([-(c - a)[1], (c - a)[0]]))
        if side @ (np.array([0.2, hipy + 0.1]) - a) < 0: side = -side
        def diagonal(p): return (p[:, :2] - a) @ side
        def over(p): return np.minimum.reduce([cloth_region(p), p[:, 1] - hipy + 0.02])
        drape = Piece.shell(b, trunk, red2, 0.032, smooth=5).clip(over).clip(diagonal)
        ripple = np.sin(diagonal(drape.pos) * 120) * np.clip(diagonal(drape.pos) / 0.05, 0, 1)
        drape.col = drape.col * (1 + 0.16 * ripple[:, None])
        drape.pos = drape.pos + np.array([0, 0, 1]) * (0.0045 * ripple[:, None] * np.sign(drape.pos[:, 2:3] - J('torso')[2]))
        pieces['cloth'].append(drape)
        # as barras são recortadas da própria toga, um pouco à frente dela
        for lo, hi in ((0.0, 0.018), (0.046, 0.054)):
            raised = Piece(drape.pos + lift(drape) * 0.004, drape.tri, np.tile(gold, (len(drape.pos), 1)), drape.skin)
            strip = faixa(raised, diagonal, lo, hi)
            pieces['metal'].append(strip)
        hem = skirt(gold, knee + 0.05, 0.017).clip(lambda p: knee + 0.085 - p[:, 1])
        pieces['metal'].append(hem)
        pieces['metal'].append(faixa(Piece.shell(b, trunk, gold, 0.023, smooth=3).clip(cloth_region), lambda p: p[:, 1], hipy + 0.008, hipy + 0.052))
        chest = V[sorted({i for f in trunk for i in f})]
        near = chest[(np.abs(chest[:, 0] - 0.11) < 0.03) & (np.abs(chest[:, 1] - (sh[1] - 0.07)) < 0.03)]
        spot = np.array([0.11, sh[1] - 0.07, near[:, 2].max() + 0.04])
        pieces['metal'].append(ellipsoid(spot, np.array([0.036, 0.036, 0.012]), gold, 'chest', nu=20, nv=10))
        pieces['metal'].append(ellipsoid(spot + [0, 0, 0.008], np.array([0.02, 0.02, 0.012]), lin('ffd978'), 'chest'))
        for k in range(14):
            t = 2 * math.pi * k / 14
            pieces['metal'].append(ellipsoid(spot + [0.031 * math.cos(t), 0.031 * math.sin(t), 0.012], np.array([0.005] * 3), lin('ffe39a'), 'chest', nu=6, nv=4))
    else:
        pieces['cloth'].append(skirt(lin('6b3d22'), knee + 0.09, 0.016))
        pieces['cloth'].append(Piece.shell(b, trunk, lin('22456e'), 0.012).clip(lambda p: np.minimum(hipy + 0.02 - p[:, 1], p[:, 1] - hipy + 0.16)))
        pieces['metal'].append(skirt(lin('e0ab45'), hipy - 0.055, 0.024).clip(lambda p: hipy + 0.025 - p[:, 1]))
        sh = J('shL')
        strap = lambda p: (p[:, 1] - hipy - 0.05) - (p[:, 0] + 0.15) * (sh[1] - hipy - 0.02) / 0.3
        torso_only = [f for f in trunk if abs(V[f, 0].mean()) < abs(sh[0]) + 0.01]
        pieces['cloth'].append(faixa(Piece.shell(b, torso_only, lin('4f2d18'), 0.019, smooth=3), strap, -0.026, 0.026).clip(lambda p: p[:, 1] - hipy))
        manica = Piece.shell(b, trunk + [f for f in body if V[f, 1].mean() < knee + 0.5 and V[f, 0].mean() > abs(sh[0])], lin('9aa4ae'), 0.013)
        manica = manica.clip(lambda p: np.minimum(p[:, 0] - sh[0] + 0.02, p[:, 1] - elbow_y + 0.2))
        manica.col = manica.col * np.where(np.sin(manica.pos[:, 1] * 190) > 0.2, 1.0, 0.62)[:, None]
        pieces['metal'].append(manica)

    # braçadeiras, sandálias e proteção das canelas
    wrist_y = elbow_y - (J('shL')[1] - elbow_y) * 0.86
    forearms = [f for f in body if abs(V[f, 0].mean()) > abs(J('shL')[0]) - 0.02 and wrist_y - 0.03 < V[f, 1].mean() < elbow_y]
    bracer = lin('e3ad3e') if kind == 'caesar' else lin('5a3319')
    pieces['metal' if kind == 'caesar' else 'cloth'].append(Piece.shell(b, forearms, bracer, 0.008).clip(lambda p: np.minimum(p[:, 1] - wrist_y - 0.02, wrist_y + 0.15 - p[:, 1])))
    legs = [f for f in body if V[f, 1].mean() < knee + 0.06]
    pieces['cloth'].append(Piece.shell(b, legs, lin('4a2a18'), 0.009, smooth=4).clip(lambda p: 0.085 - p[:, 1]))
    for y in (0.12, 0.17, 0.22):
        pieces['cloth'].append(faixa(Piece.shell(b, legs, lin('4a2a18'), 0.006), lambda p: p[:, 1], y - 0.009, y + 0.009))
    if kind == 'gladiator':
        pieces['metal'].append(Piece.shell(b, legs, lin('a7b0ba'), 0.014, smooth=2).clip(lambda p: np.minimum.reduce([p[:, 1] - 0.13, knee + 0.04 - p[:, 1], p[:, 2] - J('knL')[2] + 0.02])))
        for y in (0.135, knee - 0.05, knee + 0.025):
            pieces['metal'].append(faixa(Piece.shell(b, legs, lin('e0ab45'), 0.017, smooth=2).clip(lambda p: p[:, 2] - J('knL')[2] + 0.025), lambda p: p[:, 1], y - 0.011, y + 0.011))
    return b, pieces

def pack(a, kind):
    return base64.b64encode(np.ascontiguousarray(a, dtype=kind).tobytes()).decode()

def export(b, pieces):
    pos, col, idx4, w4, tri, groups = [], [], [], [], [], []
    base = 0
    for name, parts in pieces.items():
        start = len(tri) * 3
        for p in parts:
            order = np.argsort(-p.skin, axis=1)[:, :4]
            w = np.take_along_axis(p.skin, order, 1); w = w / w.sum(1, keepdims=True)
            q = np.round(w * 255).astype(int); q[:, 0] += 255 - q.sum(1)
            pos.append(p.pos); col.append(np.clip(p.col, 0, 1)); idx4.append(order); w4.append(q)
            tri += [[i + base for i in t] for t in p.tri]; base += len(p.pos)
        groups.append([start, len(tri) * 3 - start])
    assert base < 65536, base
    print(f'  {base} vértices, {len(tri)} triângulos')
    return {'pos': pack(np.round(np.concatenate(pos) * 10000), '<i2'), 'col': pack(np.round(np.concatenate(col) * 255), 'u1'),
            'bone': pack(np.concatenate(idx4), 'u1'), 'weight': pack(np.concatenate(w4), 'u1'), 'tri': pack(tri, '<u2'), 'groups': groups,
            'joints': np.round(b.joints, 4).tolist(), 'parent': PARENT, 'names': BONES}

MALE = 'macrodetails/caucasian-male-young'
CAESAR = {
    MALE: 1, 'macrodetails/universal-male-young-averagemuscle-averageweight': 1,
    'head/head-oval': .25, 'head/head-fat-decr': .35, 'head/head-scale-horiz-decr': .2, 'head/head-scale-vert-incr': .15,
    'chin/chin-height-incr': .25, 'chin/chin-prominent-incr': .2,
    'nose/nose-hump-incr': .45, 'nose/nose-scale-vert-incr': .5, 'nose/nose-scale-depth-incr': .45, 'nose/nose-point-down': .2,
    'mouth/mouth-scale-horiz-decr': .25, 'mouth/mouth-upperlip-height-decr': .15,
    'forehead/forehead-scale-vert-incr': .25,
    'cheek/?-cheek-bones-incr': .35, 'cheek/?-cheek-volume-decr': .3, 'eyes/?-eye-push1-in': .15,
}
GLADIATOR = {
    MALE: 1, 'macrodetails/universal-male-young-maxmuscle-averageweight': 1,
    'head/head-square': .4, 'chin/chin-prominent-incr': .35, 'chin/chin-width-incr': .3, 'nose/nose-scale-horiz-incr': .2,
}

data = {}
for kind, shape in (('caesar', CAESAR), ('gladiator', GLADIATOR)):
    print(kind)
    data[kind] = export(*make(shape, kind))
with open(OUT, 'w') as f:
    f.write('// Gerado por tools/gerar_personagens.py; não editar à mão.\nexport default ' + json.dumps(data, separators=(',', ':')) + ';\n')
print(OUT, os.path.getsize(OUT) // 1024, 'kB')
