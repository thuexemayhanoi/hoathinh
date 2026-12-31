# Blender (bpy, chương trình ngoài): nạp GLB, dựng ánh sáng, render Cycles CPU. Lưu kèm .blend để chỉnh tay.  python nhan_glb.py vao.glb ra.png mau rong
import sys, json, math, time, bpy
from mathutils import Vector
glb, ra, mau, rong = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); t0 = time.time()
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glb); luoi = [o for o in bpy.data.objects if o.type == 'MESH']
P = [o.matrix_world @ Vector(c) for o in luoi for c in o.bound_box]; lo = Vector([min(p[i] for p in P) for i in range(3)]); hi = Vector([max(p[i] for p in P) for i in range(3)]); tam = (lo + hi) / 2; cao = hi.z - lo.z
bpy.ops.mesh.primitive_plane_add(size=60, location=(tam.x, tam.y, lo.z)); s = bpy.context.object; m = bpy.data.materials.new('san'); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.045, .05, .075, 1); s.data.materials.append(m)
def den(ten, vi, luc, mau_, co=2):
    L = bpy.data.lights.new(ten, 'AREA'); L.energy = luc; L.color = mau_; L.size = co; o = bpy.data.objects.new(ten, L); o.location = tam + Vector(vi); o.rotation_euler = (tam - o.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
den('chinh', (2.4, -3.2, 2.6), 420, (1, .82, .60)); den('vien', (-2.6, 2.6, 2.2), 520, (.45, .62, 1)); den('do', (-3, -2.6, .6), 90, (.6, .7, 1), 4)
W = bpy.data.worlds.new('troi'); W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.012, .016, .035, 1); bpy.context.scene.world = W
C = bpy.data.cameras.new('may'); C.lens = 60; o = bpy.data.objects.new('may', C); rg = max((hi.x - lo.x) * 1.15, cao * 16 / 9 * 1.12); o.location = tam + Vector((.35, -rg * 1.68, .25)); o.rotation_euler = (tam - o.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
S = bpy.context.scene; S.camera = o; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = mau; S.cycles.use_denoising = True; S.render.resolution_x = rong; S.render.resolution_y = rong * 9 // 16; S.render.filepath = ra; S.view_settings.view_transform = 'AgX'
bpy.ops.wm.save_as_mainfile(filepath=ra.rsplit('.', 1)[0] + '.blend')
try: bpy.ops.render.render(write_still=True)
except Exception:
    S.cycles.use_denoising = False; bpy.ops.render.render(write_still=True)
print(); print(json.dumps(dict(luoi=len(luoi), dinh=sum(len(x.data.vertices) for x in luoi), cao=round(cao, 3), vatLieu=len(bpy.data.materials), anh=ra, giay=round(time.time() - t0, 1), ban=bpy.app.version_string)))
