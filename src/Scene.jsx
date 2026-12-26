import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Grid } from "@react-three/drei";
import * as THREE from "three";

function Concrete({position,scale,wire=false}) {
  return <mesh position={position} scale={scale} castShadow receiveShadow>
    <boxGeometry args={[1,1,1]} />
    <meshStandardMaterial color={wire ? "#1e3442" : "#87939d"} roughness={0.88} metalness={0.08}
      wireframe={wire} transparent={wire} opacity={wire ? .22 : 1}/>
  </mesh>;
}
function Rebar({position,rotation=[0,0,0],length=2,radius=.035,color="#a64d32"}) {
 return <mesh position={position} rotation={rotation} castShadow>
  <cylinderGeometry args={[radius,radius,length,10]}/>
  <meshStandardMaterial color={color} metalness={.72} roughness={.32}/>
 </mesh>;
}
function CrackLine({points,color="#ffb04a",radius=.025}) {
 const curve = useMemo(()=>new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),[points]);
 return <mesh><tubeGeometry args={[curve,36,radius,6,false]}/><meshBasicMaterial color={color}/></mesh>;
}
function Column({progress,xray}) {
 const reveal=progress>.17;
 return <group>
  <Concrete position={[0,0,0]} scale={[1.1,3.4,1.1]} />
  {reveal && <group>
    {[ -.27,0,.27 ].map((x,i)=><Rebar key={i} position={[x,0,.0]} length={3.15} radius={.055}/>)}
    {Array.from({length:9},(_,i)=><Rebar key={"s"+i} position={[0,-1.35+i*.34,0]} rotation={[Math.PI/2,0,0]} length={.88} radius={.025} color="#b65c37"/>)}
  </group>}
  {progress<.65 && <mesh position={[.34,.1,.45]} scale={[.46,1.6,.18]} rotation={[0,0,-.12]}><boxGeometry/><meshStandardMaterial color="#aab2b8" roughness={1} /></mesh>}
  {progress>.42 && <Concrete position={[0,0,0]} scale={[1.42,3.7,1.42]} />}
  {xray && <Concrete position={[0,0,0]} scale={[1.48,3.75,1.48]} wire />}
 </group>;
}
function Beam({progress,xray}) {
 const sag=progress<.5 ? -.18 : -.035;
 return <group>
  <mesh position={[0,sag,0]} castShadow><boxGeometry args={[4.8,.55,.8,24,3,3]}/><meshStandardMaterial color="#87939d" roughness={.8}/></mesh>
  <mesh position={[-2.1,-.48,0]}><boxGeometry args={[.45,1.1,.8]}/><meshStandardMaterial color="#66737e"/></mesh>
  <mesh position={[2.1,-.48,0]}><boxGeometry args={[.45,1.1,.8]}/><meshStandardMaterial color="#66737e"/></mesh>
  {progress<.55 && <CrackLine points={[[-.32,-.22,.42],[-.18,-.4,.42],[0,-.48,.42],[.17,-.37,.42],[.3,-.2,.42]]}/>}
  {progress>.35 && <mesh position={[0,-.34,.01]}><boxGeometry args={[3.3,.09,.88]}/><meshStandardMaterial color="#28c6a0" metalness={.6}/></mesh>}
  {xray && [-1.4,-.7,0,.7,1.4].map(x=><Rebar key={x} position={[x,-.08,0]} rotation={[0,0,Math.PI/2]} length={.65} radius={.035}/>)}
 </group>;
}
function Shear({progress,xray}) {
 return <group>
  <Concrete position={[0,0,0]} scale={[4.4,.7,1]}/><Concrete position={[-1.9,-.9,0]} scale={[.6,1.6,1]}/><Concrete position={[1.9,-.9,0]} scale={[.6,1.6,1]}/>
  {progress<.58 && <CrackLine points={[[-1.45,.35,.53],[-1.1,.08,.53],[-.72,-.25,.53],[-.35,-.34,.53]]}/>}
  {progress>.3 && <group>{[-1.5,-1,-.5,0,.5,1,1.5].map(x=><mesh key={x} position={[x,.02,.57]} rotation={[0,0,.04]}><boxGeometry args={[.22,.92,.07]}/><meshStandardMaterial color="#21c6a2" metalness={.45}/></mesh>)}</group>}
  {xray && [-1.5,-.8,0,.8,1.5].map(x=><Rebar key={x} position={[x,0,0]} rotation={[0,0,Math.PI/2]} length={.6}/>)}
 </group>;
}
function Masonry({progress}) {
 return <group>
  {Array.from({length:5},(_,row)=>Array.from({length:7},(_,col)=><mesh key={`${row}-${col}`} position={[-2.1+col*.7+(row%2)*.35,-1.05+row*.52,0]}>
   <boxGeometry args={[.66,.48,.3]}/><meshStandardMaterial color="#a96e4b" roughness={.95}/>
  </mesh>))}
  {progress<.55 && <CrackLine points={[[-1.8,1.1,.2],[-1.45,.65,.2],[-1.1,.2,.2],[-.75,-.2,.2],[-.4,-.65,.2],[0,-1,.2]]}/>}
  {progress>.3 && <group>{[-1.5,-.8,-.1,.6,1.3].map(x=><mesh key={x} position={[x,0,.22]}><boxGeometry args={[.035,2.2,.06]}/><meshStandardMaterial color="#23c6a2"/></mesh>)}</group>}
 </group>;
}
function Building({progress}) {
 const sway=progress<.4 ? .12 : .025;
 return <group>
  {Array.from({length:4},(_,floor)=><group key={floor} position={[0,floor*1.05-1.6,0]}>
   {[-1.4,0,1.4].map(x=><Concrete key={x} position={[x,0,0]} scale={[.16,1,.16]}/>)}
   <Concrete position={[0,.5,0]} scale={[3, .12,.22]}/>
   {floor>0 && <Concrete position={[0,.65,-.2]} scale={[2.9,.7,.08]}/>}
  </group>)}
  <group rotation={[0,0,sway]}>{progress>.4 && [-1,1].map(x=><mesh key={x} position={[x*.62,-1.1,.2]} rotation={[0,0,x*.68]}><boxGeometry args={[.1,2.2,.12]}/><meshStandardMaterial color="#20c49d" metalness={.55}/></mesh>)}</group>
  {[-1.4,0,1.4].map(x=><mesh key={x} position={[x,-1.6,.14]}><boxGeometry args={[.23,.23,.23]}/><meshStandardMaterial color="#ff9d43" emissive="#8c3210"/></mesh>)}
 </group>;
}
function Model({type,progress,xray,mode}) {
 const group=useRef();
 useFrame((state)=>{
   if(group.current && type==="softstorey" && mode==="defect") group.current.rotation.z=Math.sin(state.clock.elapsedTime*2.3)*.018*(1-progress);
 });
 return <group ref={group}>
  {type==="corrosion" && <Column progress={progress} xray={xray}/>}
  {type==="flexural" && <Beam progress={progress} xray={xray}/>}
  {type==="shear" && <Shear progress={progress} xray={xray}/>}
  {type==="masonry" && <Masonry progress={progress}/>}
  {type==="softstorey" && <Building progress={progress}/>}
 </group>;
}
export default function Scene({type,progress,xray,mode}) {
 return <Canvas shadows camera={{position:[5,3.5,6],fov:42}} dpr={[1,1.6]}>
  <color attach="background" args={["#101a27"]}/><ambientLight intensity={1.1}/>
  <directionalLight position={[5,8,5]} intensity={2} castShadow/><pointLight position={[-4,2,-3]} intensity={45} color="#1b9ab5"/>
  <Grid position={[0,-2,0]} args={[14,14]} cellSize={.5} cellThickness={.5} cellColor="#294256" sectionSize={2} sectionThickness={1} sectionColor="#3d6278" fadeDistance={18} infiniteGrid/>
  <Model type={type} progress={progress} xray={xray} mode={mode}/>
  <OrbitControls makeDefault enableDamping dampingFactor={.08} minDistance={3} maxDistance={13}/><Environment preset="city"/>
 </Canvas>;
}
