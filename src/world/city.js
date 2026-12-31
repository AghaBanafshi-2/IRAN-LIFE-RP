export function createCity(scene,T){
 const colliders=[];const mat=(c,r=.82,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const asphalt=mat(0x30373a),walk=mat(0xaaa49a),glass=new T.MeshPhysicalMaterial({color:0x8fb5c4,roughness:.2,metalness:.15,transparent:true,opacity:.55}),roof=mat(0x8c7968),colors=[0xd7c9b6,0xc5b8a7,0xb9b2a7,0xd5d0c5];
 function box(w,h,d,m,x,y,z,solid=false){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);if(solid){const b=new T.Box3().setFromObject(o);colliders.push(b);o.userData.solid=true}return o}
 box(240,.3,240,mat(0x526b53),0,-.23,0);box(240,.12,22,asphalt,0,.02,0);box(22,.12,240,asphalt,0,.02,0);
 for(const p of [-72,72]){box(12,.12,240,asphalt,p,.02,0);box(240,.12,12,asphalt,0,.02,p)}
 for(const s of [-1,1]){box(4,.28,240,walk,s*15,.16,0);box(240,.28,4,walk,0,.16,s*15);for(const p of [-72,72]){box(3,.28,240,walk,p+s*8,.16,0);box(240,.28,3,walk,0,.16,p+s*8)}}
 function sign(text){const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');x.fillStyle='#173c37';x.fillRect(0,0,512,128);x.fillStyle='#f5d8a2';x.font='bold 48px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,64);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:tx})}
 let seed=0;for(const x of [-102,-72,-42,42,72,102])for(const z of [-102,-72,-42,42,72,102]){if(Math.abs(x)<30&&Math.abs(z)<30)continue;const w=18+(seed%3)*2,d=16+(seed%2)*3,h=12+(seed%4)*3,front=z+d/2+.04;box(w,h,d,mat(colors[seed%4]),x,.28+h/2,z,true);box(w+.25,.22,d+.25,roof,x,.28+h+.1,z);
  const floors=Math.floor(h/3.2);for(let f=0;f<floors;f++){const y=1.7+f*3.05;if(y>h-.8)continue;const count=Math.max(2,Math.floor(w/3.1));for(let i=0;i<count;i++){const xx=x-w/2+1.7+i*(w-3.4)/Math.max(1,count-1);box(1.15,1.45,.07,glass,xx,y,front);box(1.22,.07,.09,mat(0xe8e0d3),xx,y+.76,front+.03)}}
  if(seed%4===0){box(w*.88,2.2,.12,mat(0x20353b),x,1.45,front+.07);box(w*.9,.8,.2,sign(['سوپرمارکت','نانوایی','کافه','فروشگاه'][seed%4]),x,3,front+.14)}seed++}
 function tree(x,z){const trunk=new T.Mesh(new T.CylinderGeometry(.16,.24,2.8,8),mat(0x68482f));trunk.position.set(x,1.4,z);scene.add(trunk);const crown=new T.Mesh(new T.IcosahedronGeometry(1.5,2),mat(0x426d49));crown.position.set(x,3.2,z);crown.castShadow=true;scene.add(crown)}
 for(let z=-108;z<=108;z+=18){tree(-18,z);tree(18,z)}
 return{colliders};
}