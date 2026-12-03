import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const materials = new Map();
function material(color, roughness = .62, metalness = .08) {
  const key = `${color}:${roughness}:${metalness}`;
  if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({ color, roughness, metalness }));
  return materials.get(key);
}
function mesh(parent, geometry, mat, position, castShadow = true) {
  const item = new THREE.Mesh(geometry, mat);
  item.position.set(...position);
  item.castShadow = castShadow;
  item.receiveShadow = true;
  parent.add(item);
  return item;
}

// Original, procedural models: no third-party game meshes or textures.
export function createAgentModel(agent, team = 0) {
  const root = new THREE.Group();
  const suit = material(agent.color, .55, .1);
  const armor = material(team === 0 ? 0x253b43 : 0x44333b, .44, .24);
  const dark = material(0x192129, .58, .24);
  const skin = material(0xc98e72, .78, 0);
  const glow = new THREE.MeshStandardMaterial({ color: agent.color, emissive: agent.color, emissiveIntensity: 1.2, roughness: .34 });
  const torso = mesh(root, new THREE.CapsuleGeometry(.29, .45, 5, 12), suit, [0, 1.08, 0]);
  mesh(root, new THREE.BoxGeometry(.52, .4, .3), armor, [0, 1.17, -.045]);
  mesh(root, new THREE.BoxGeometry(.11, .38, .08), dark, [0, 1.17, .14]);
  mesh(root, new THREE.SphereGeometry(.205, 18, 14), skin, [0, 1.69, 0]);
  mesh(root, new THREE.SphereGeometry(.235, 18, 12, 0, Math.PI * 2, 0, Math.PI * .58), suit, [0, 1.76, 0]);
  // Distinctive eye visor, shoulder plates, belt kit and backpack silhouette.
  const visor = mesh(root, new THREE.BoxGeometry(.29, .065, .18), glow, [0, 1.7, -.16], false);
  mesh(root, new THREE.BoxGeometry(.35, .29, .18), dark, [0, 1.12, .23]);
  mesh(root, new THREE.BoxGeometry(.18, .24, .12), armor, [-.31, 1.3, -.02]);
  mesh(root, new THREE.BoxGeometry(.18, .24, .12), armor, [.31, 1.3, -.02]);
  mesh(root, new THREE.BoxGeometry(.35, .48, .2), dark, [0, 1.18, .28]);
  const limbs = [];
  for (const side of [-1, 1]) {
    const armPivot = new THREE.Group(); armPivot.position.set(side * .32, 1.3, -.02); root.add(armPivot);
    mesh(armPivot, new THREE.CapsuleGeometry(.09, .38, 4, 9), armor, [0, -.2, 0]);
    mesh(armPivot, new THREE.BoxGeometry(.13, .14, .22), dark, [0, -.39, -.13]);
    limbs.push(armPivot);
    const legPivot = new THREE.Group(); legPivot.position.set(side * .14, .58, 0); root.add(legPivot);
    mesh(legPivot, new THREE.CapsuleGeometry(.12, .42, 4, 9), dark, [0, -.22, 0]);
    mesh(legPivot, new THREE.BoxGeometry(.17, .13, .32), armor, [0, -.47, -.08]);
    limbs.push(legPivot);
  }
  // Visible custom compact rifle held at low ready.
  const held = new THREE.Group(); held.position.set(.28, 1.06, -.3); held.rotation.x = -.06; root.add(held);
  mesh(held, new THREE.BoxGeometry(.11, .13, .42), dark, [0, 0, -.05]);
  mesh(held, new THREE.BoxGeometry(.075, .075, .31), material(0x66737b, .36, .55), [0, .025, -.38]);
  mesh(held, new THREE.BoxGeometry(.14, .1, .17), suit, [0, .015, .03]);
  mesh(held, new THREE.BoxGeometry(.1, .2, .1), dark, [0, -.13, .02]);
  const hpBg = mesh(root, new THREE.PlaneGeometry(.72, .055), new THREE.MeshBasicMaterial({ color: 0x11151c, side: THREE.DoubleSide }), [0, 2.12, 0], false);
  const hpBar = mesh(root, new THREE.PlaneGeometry(.68, .035), new THREE.MeshBasicMaterial({ color: agent.color, side: THREE.DoubleSide }), [0, 2.12, -.008], false);
  root.userData = { torso, limbs, visor, held, hpBar, hpBg, phase: Math.random() * 8, agent: agent.id };
  return root;
}

export function animateAgent(model, dt, moving, yaw = 0) {
  const u = model.userData;
  u.phase += dt * (moving ? 9 : 1.8);
  model.rotation.y = yaw;
  model.position.y = moving ? Math.abs(Math.sin(u.phase)) * .035 : 0;
  u.torso.rotation.z = moving ? Math.sin(u.phase) * .035 : 0;
  u.limbs.forEach((limb, i) => { limb.rotation.x = moving ? Math.sin(u.phase + (i % 2) * Math.PI) * .42 : Math.sin(u.phase) * .018; });
  u.held.rotation.x = moving ? -.06 + Math.sin(u.phase * 2) * .025 : -.06;
}

export function setModelHealth(model, health) {
  if (!model) return;
  model.userData.hpBar.scale.x = Math.max(.02, Math.min(1, health / 100));
  model.userData.hpBar.position.x = -.34 * (1 - Math.max(0, health / 100));
}

export function createFirstPersonWeapon(camera) {
  const root = new THREE.Group();
  root.position.set(.36, -.31, -.68);
  camera.add(root);
  const body = material(0x28323b, .38, .58), dark = material(0x141b23, .42, .4), metal = material(0x72818a, .32, .68), accent = material(0xe56559, .38, .2);
  const add = (geometry, mat, pos, parent = root) => mesh(parent, geometry, mat, pos);
  // Receiver and contoured handguard.
  add(new THREE.BoxGeometry(.2, .16, .48), body, [0, 0, 0]);
  add(new THREE.BoxGeometry(.22, .13, .28), dark, [0, -.015, .27]);
  add(new THREE.CylinderGeometry(.036, .036, .43, 12), metal, [0, .025, -.39]).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(.07, .055, .09, 12), dark, [0, .025, -.61]).rotation.x = Math.PI / 2;
  add(new THREE.BoxGeometry(.12, .085, .15), dark, [0, .115, -.02]);
  add(new THREE.BoxGeometry(.035, .085, .06), metal, [0, .19, -.04]);
  add(new THREE.BoxGeometry(.11, .045, .12), accent, [0, .105, -.34]);
  add(new THREE.BoxGeometry(.12, .18, .11), dark, [0, -.15, .09]);
  const magazine = add(new THREE.BoxGeometry(.105, .22, .12), body, [0, -.19, -.045]);
  const slide = add(new THREE.BoxGeometry(.15, .045, .29), metal, [0, .085, -.035]);
  const chargingHandle = add(new THREE.CylinderGeometry(.018, .018, .09, 8), dark, [.095, .08, .02]); chargingHandle.rotation.z = Math.PI / 2;
  add(new THREE.BoxGeometry(.022, .025, .18), accent, [.115, .01, -.08]);
  const flash = new THREE.PointLight(0xffa45b, 0, 4); root.add(flash);
  return { root, magazine, slide, flash, basePosition: new THREE.Vector3(.36, -.31, -.68) };
}

export function createTacticalMap(scene) {
  const floor = mesh(scene, new THREE.BoxGeometry(44, .4, 44), material(0x48534f), [0, -.22, 0], false);
  const grid = new THREE.GridHelper(44, 44, 0x83998f, 0x788780); grid.position.y = -.015; grid.material.transparent = true; grid.material.opacity = .13; scene.add(grid);
  const concrete = material(0x777e79), dark = material(0x313a3d), trim = material(0x252f34, .42, .3), glass = new THREE.MeshPhysicalMaterial({ color: 0x90d6ca, roughness: .18, metalness: .15, transparent: true, opacity: .31 });
  const cover = [ [-8,-7,7,2.6,1.2], [7,-9,2,6,1.35], [-1,-1,5,2,1.4], [9,4,6,2,1.2], [-8,7,2,6,1.3], [1,11,7,1.7,1.1], [-13,0,2,5,1.1], [14,-3,2,5,1.1], [0,-14,5,1.5,1] ];
  const walls = [[0,-22,44,1],[0,22,44,1],[-22,0,1,44],[22,0,1,44], ...cover.map(([x,z,w,d])=>[x,z,w,d])];
  for (const [x,z,w,d] of walls) {
    const h = Math.min(w,d) < 1.1 ? 3 : (cover.find(c=>c[0]===x&&c[1]===z)?.[4] || 2.4);
    mesh(scene, new THREE.BoxGeometry(w,h,d), concrete, [x,h/2,z]);
    mesh(scene, new THREE.BoxGeometry(w+.04,.07,d+.04), trim, [x,h+.035,z]);
  }
  cover.forEach(([x,z,w,d,h],i)=>{if(i%3===1)mesh(scene,new THREE.BoxGeometry(w,.9,.09),glass,[x,h+.9,z],false);});
  const sites=[{name:'A',x:-11,z:-12},{name:'B',x:11,z:10}];
  for(const s of sites){
    const pad=new THREE.Mesh(new THREE.CylinderGeometry(3.1,3.1,.035,48),new THREE.MeshStandardMaterial({color:0x50bba7,transparent:true,opacity:.14,emissive:0x123e38,emissiveIntensity:.7}));pad.position.set(s.x,.01,s.z);scene.add(pad);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(3.1,.045,8,64),material(0x83f0d7,.4,.15));ring.rotation.x=Math.PI/2;ring.position.set(s.x,.08,s.z);scene.add(ring);
    for(let i=0;i<4;i++){const a=i*Math.PI/2;mesh(scene,new THREE.BoxGeometry(.16,.12,.16),material(0xe56559),[s.x+Math.cos(a)*3,.08,s.z+Math.sin(a)*3]);}
    const sign=mesh(scene,new THREE.BoxGeometry(1.7,.45,.08),material(0x26373a),[s.x,3,s.z]);
  }
  for(const [x,z,color] of [[-16,-16,0xff8167],[16,13,0x72ddce],[-13,15,0xffb673],[13,-17,0x70dacc]]){
    const lamp=new THREE.PointLight(color,18,10,2);lamp.position.set(x,2.8,z);scene.add(lamp);
    const bulb=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:2});mesh(scene,new THREE.BoxGeometry(.34,.1,.34),bulb,[x,2.8,z]);
  }
  return { cover, walls: walls.map(([x,z,sx,sz])=>({x,z,sx,sz})), sites };
}
