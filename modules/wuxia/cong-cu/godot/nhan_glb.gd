# Godot 4 headless: nạp GLB lúc chạy, đếm lưới, đỉnh, vật liệu, hộp bao. In một dòng "KQ {json}".
extends SceneTree
func _init():
	var a = OS.get_cmdline_user_args(); var d = GLTFDocument.new(); var s = GLTFState.new(); var e = d.append_from_file(a[0], s)
	if e != OK: print("KQ ", JSON.stringify({"ok": false, "loi": e})); quit(1); return
	var g = d.generate_scene(s); var n = 0; var v = 0; var hop = AABB(); var dau = true; var ngan = [g]
	while ngan.size() > 0:
		var x = ngan.pop_back(); ngan.append_array(x.get_children())
		if x is MeshInstance3D and x.mesh:
			n += 1
			for i in x.mesh.get_surface_count(): v += x.mesh.surface_get_array_len(i) if x.mesh is ArrayMesh else 0
			var b = x.mesh.get_aabb()
			if dau: hop = b; dau = false
			else: hop = hop.merge(b)
	print("KQ ", JSON.stringify({"ok": n > 0, "luoi": n, "dinh": v, "vatLieu": s.materials.size(), "cao": snappedf(hop.size.y, .001), "ban": Engine.get_version_info().string})); quit(0)
