/* ================= 3D BACKGROUND ================= */
(()=>{if(!window.THREE)return;
 const cv=$('#bg'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(55,1,.1,100);C.position.z=9;
 const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(2,.55,160,18),new THREE.MeshBasicMaterial({color:0x22d3ee,wireframe:true,transparent:true,opacity:.45}));
 knot.position.x=3.2;S.add(knot);
 const orb=[];for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.35+i*.08,0),new THREE.MeshBasicMaterial({color:[0xff3b8e,0x8b5cf6,0xff9f43,0x22d3ee][i],wireframe:true}));m.userData={a:i*1.6,r:3.4+i*.5,s:.3+i*.1};S.add(m);orb.push(m)}
 const N=700,pos=new Float32Array(N*3);for(let i=0;i<N*3;i++)pos[i]=(Math.random()-.5)*30;
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.04,color:0xc4b5fd,transparent:true,opacity:.7}));S.add(pts);
 let mx=0,my=0;addEventListener('mousemove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 const rs=()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();knot.position.x=innerWidth<860?0:3.2};rs();addEventListener('resize',rs);
 const clk=new THREE.Clock();
 (function loop(){const t=clk.getElapsedTime(),sy=scrollY/innerHeight;
  if(!reduce){knot.material.color.setHSL((.5+t*.03)%1,.85,.6);knot.rotation.x=t*.15+sy*.8;knot.rotation.y=t*.2+mx*1.2;knot.position.y=-sy*1.2+Math.sin(t)*.2;
   orb.forEach(o=>{const u=o.userData,a=u.a+t*u.s;o.position.set(knot.position.x+Math.cos(a)*u.r,knot.position.y+Math.sin(a*1.3)*u.r*.6,Math.sin(a)*u.r*.5);o.rotation.x=t;o.rotation.y=t*.7});
   pts.rotation.y=t*.02+mx*.2;pts.rotation.x=my*.2;C.position.x+=(mx*1.5-C.position.x)*.04;C.position.y+=(-my*1.2-C.position.y)*.04;C.lookAt(0,0,0)}
  R.render(S,C);requestAnimationFrame(loop)})()})();
