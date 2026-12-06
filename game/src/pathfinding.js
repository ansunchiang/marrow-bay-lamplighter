/* Walkable polygon rasterizer and smoothed A* pathfinding for scene navigation. */
'use strict';

window.MARROW = window.MARROW || {};

var WALK_CELL = 16;
var WALK_COLS = 80;
var WALK_ROWS = 40;

function pointInPolygon(px, py, poly) {
  var inside = false;
  for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if (((yi > py) !== (yj > py)) && (px < ((xj - xi) * (py - yi)) / ((yj - yi) || 1e-6) + xi)) inside = !inside;
  }
  return inside;
}

function buildWalkGrid(walkPolys, blockedPolys) {
  var grid = new Uint8Array(WALK_COLS * WALK_ROWS);
  var blocked = blockedPolys || [];
  for (var r = 0; r < WALK_ROWS; r++) {
    var cy = r * WALK_CELL + 8;
    for (var c = 0; c < WALK_COLS; c++) {
      var cx = c * WALK_CELL + 8;
      var ok = false;
      for (var p = 0; p < walkPolys.length; p++) if (pointInPolygon(cx, cy, walkPolys[p])) { ok = true; break; }
      if (ok) for (var b = 0; b < blocked.length; b++) if (pointInPolygon(cx, cy, blocked[b])) { ok = false; break; }
      grid[r * WALK_COLS + c] = ok ? 1 : 0;
    }
  }
  return { cols: WALK_COLS, rows: WALK_ROWS, cell: WALK_CELL, data: grid };
}

function isWalkableCell(grid, c, r) {
  return c >= 0 && r >= 0 && c < grid.cols && r < grid.rows && grid.data[r * grid.cols + c] === 1;
}

function isWalkablePoint(grid, x, y) {
  return isWalkableCell(grid, Math.floor(x / grid.cell), Math.floor(y / grid.cell));
}

function findNearestWalkable(grid, x, y) {
  var cx = Math.max(0, Math.min(grid.cols - 1, Math.floor(x / grid.cell)));
  var cy = Math.max(0, Math.min(grid.rows - 1, Math.floor(y / grid.cell)));
  if (isWalkableCell(grid, cx, cy)) return { x: x, y: y, c: cx, r: cy };
  var best = null, bestD = Infinity;
  for (var rad = 1; rad < 36; rad++) {
    for (var dr = -rad; dr <= rad; dr++) {
      for (var dc = -rad; dc <= rad; dc++) {
        if (Math.abs(dr) !== rad && Math.abs(dc) !== rad) continue;
        var nc = cx + dc, nr = cy + dr;
        if (!isWalkableCell(grid, nc, nr)) continue;
        var px = nc * grid.cell + 8, py = nr * grid.cell + 8;
        var d2 = (px - x) * (px - x) + (py - y) * (py - y);
        if (d2 < bestD) { bestD = d2; best = { x: px, y: py, c: nc, r: nr }; }
      }
    }
    if (best) return best;
  }
  return { x: x, y: y, c: cx, r: cy };
}

function hasLineOfSight(grid, a, b) {
  var dx = b.x - a.x, dy = b.y - a.y;
  var steps = Math.max(2, Math.ceil(Math.hypot(dx, dy) / 7));
  for (var i = 1; i < steps; i++) if (!isWalkablePoint(grid, a.x + dx * (i / steps), a.y + dy * (i / steps))) return false;
  return true;
}

function smoothWalkPath(grid, raw) {
  if (raw.length <= 2) return raw;
  var out = [raw[0]], anchor = 0;
  while (anchor < raw.length - 1) {
    var far = anchor + 1;
    for (var probe = raw.length - 1; probe > anchor + 1; probe--) {
      if (hasLineOfSight(grid, raw[anchor], raw[probe])) { far = probe; break; }
    }
    out.push(raw[far]); anchor = far;
  }
  return out;
}

function findWalkPath(grid, sx, sy, gx, gy) {
  var start = findNearestWalkable(grid, sx, sy);
  var goal = findNearestWalkable(grid, gx, gy);
  if ((start.c === goal.c && start.r === goal.r) || hasLineOfSight(grid, start, goal)) return [{ x: goal.x, y: goal.y }];

  var n = grid.cols * grid.rows;
  var gScore = new Float32Array(n), fScore = new Float32Array(n), came = new Int32Array(n);
  var closed = new Uint8Array(n), inOpen = new Uint8Array(n);
  gScore.fill(Infinity); fScore.fill(Infinity); came.fill(-1);

  var sIdx = start.r * grid.cols + start.c, gIdx = goal.r * grid.cols + goal.c;
  gScore[sIdx] = 0; fScore[sIdx] = Math.hypot(goal.c - start.c, goal.r - start.r);
  var open = [sIdx]; inOpen[sIdx] = 1;
  var dirs = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]];
  var best = sIdx, bestDist = fScore[sIdx];

  while (open.length > 0) {
    var bp = 0;
    for (var k = 1; k < open.length; k++) if (fScore[open[k]] < fScore[open[bp]]) bp = k;
    var cur = open.splice(bp, 1)[0];
    inOpen[cur] = 0;
    if (cur === gIdx) { best = gIdx; break; }
    closed[cur] = 1;

    var cc = cur % grid.cols, cr = Math.floor(cur / grid.cols);
    var dGoal = Math.hypot(goal.c - cc, goal.r - cr);
    if (dGoal < bestDist) { bestDist = dGoal; best = cur; }

    for (var d = 0; d < dirs.length; d++) {
      var nc = cc + dirs[d][0], nr = cr + dirs[d][1];
      if (!isWalkableCell(grid, nc, nr)) continue;
      if (dirs[d][0] && dirs[d][1] && (!isWalkableCell(grid, cc + dirs[d][0], cr) || !isWalkableCell(grid, cc, cr + dirs[d][1]))) continue;
      var nIdx = nr * grid.cols + nc;
      if (closed[nIdx]) continue;
      var tent = gScore[cur] + dirs[d][2];
      if (tent < gScore[nIdx]) {
        came[nIdx] = cur; gScore[nIdx] = tent; fScore[nIdx] = tent + Math.hypot(goal.c - nc, goal.r - nr);
        if (!inOpen[nIdx]) { open.push(nIdx); inOpen[nIdx] = 1; }
      }
    }
  }

  var rev = [];
  for (var ptr = best; ptr !== -1; ptr = came[ptr]) {
    rev.push({ x: (ptr % grid.cols) * grid.cell + 8, y: Math.floor(ptr / grid.cols) * grid.cell + 8 });
    if (ptr === sIdx) break;
  }
  rev.reverse();
  if (rev.length > 0 && best === gIdx) rev[rev.length - 1] = { x: goal.x, y: goal.y };
  var sm = smoothWalkPath(grid, rev);
  if (sm.length > 1) sm.shift();
  return sm;
}

window.MARROW.pathfinding = {
  pointInPolygon: pointInPolygon, buildWalkGrid: buildWalkGrid, isWalkablePoint: isWalkablePoint,
  findNearestWalkable: findNearestWalkable, findWalkPath: findWalkPath, smoothWalkPath: smoothWalkPath,
};
