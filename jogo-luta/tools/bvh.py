"""Leitura de BVH e cinemática direta, só com numpy."""
import numpy as np

def _rot(axis, deg):
    a = np.radians(deg); c, s = np.cos(a), np.sin(a); o, z = np.ones_like(a), np.zeros_like(a)
    rows = {'X': [[o, z, z], [z, c, -s], [z, s, c]], 'Y': [[c, z, s], [z, o, z], [-s, z, c]], 'Z': [[c, -s, z], [s, c, z], [z, z, o]]}[axis]
    return np.moveaxis(np.array(rows), 2, 0)

class Bvh:
    def __init__(self, path):
        lines = open(path).read().split('\n')
        self.names, self.parent, self.offset, chans, stack = [], [], [], [], []
        last, end, i = -1, False, 0
        while not lines[i].startswith('MOTION'):
            t = lines[i].split(); i += 1
            if not t: continue
            if t[0] in ('ROOT', 'JOINT'):
                self.names.append(t[1]); self.parent.append(stack[-1] if stack else -1); last = len(self.names) - 1
            elif t[0] == 'End': end = True
            elif t[0] == '{': stack.append(-2 if end else last)
            elif t[0] == '}': stack.pop(); end = False
            elif t[0] == 'OFFSET' and not end: self.offset.append([float(x) for x in t[1:]])
            elif t[0] == 'CHANNELS': chans.append(t[2:])
        n = int(lines[i + 1].split()[1]); self.dt = float(lines[i + 2].split()[2])
        data = np.array([[float(x) for x in l.split()] for l in lines[i + 3:i + 3 + n]])
        data = data[2:]  # os primeiros quadros são a pose em T
        self.n = len(data); self.offset = np.array(self.offset)
        J = len(self.names); self.R = np.zeros((self.n, J, 3, 3)); self.P = np.zeros((self.n, J, 3)); c = 0
        for j in range(J):
            local, pos = np.tile(np.eye(3), (self.n, 1, 1)), np.tile(self.offset[j], (self.n, 1))
            for ch in chans[j]:
                v = data[:, c]; c += 1
                if ch.endswith('position'):
                    if self.parent[j] < 0: pos[:, 'XYZ'.index(ch[0])] = v
                else: local = local @ _rot(ch[0], v)
            p = self.parent[j]
            if p < 0: self.R[:, j], self.P[:, j] = local, pos
            else:
                self.R[:, j] = self.R[:, p] @ local
                self.P[:, j] = self.P[:, p] + np.einsum('nij,nj->ni', self.R[:, p], pos)
    def i(self, name): return self.names.index(name)
    def pos(self, name): return self.P[:, self.i(name)]
    def rot(self, name): return self.R[:, self.i(name)]
