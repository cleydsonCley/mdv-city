'use client'
import {Canvas,useFrame} from '@react-three/fiber'
import {ContactShadows} from '@react-three/drei'
import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'
import {Suspense} from 'react'
import Model from './Model'
type V=[number,number,number]
const C=({p,r,l,c,z=0}:{p:V;r:number;l:number;c:string;z?:number})=><mesh position={p} rotation-z={z} castShadow><capsuleGeometry args={[r,l,8,16]}/><meshStandardMaterial color={c} roughness={.6}/></mesh>
const S=({p,r,c,s=[1,1,1]}:{p:V;r:number;c:string;s?:V})=><mesh position={p} scale={s} castShadow><sphereGeometry args={[r,32,32]}/><meshStandardMaterial color={c} roughness={.6}/></mesh>
const skin='#a96c4b',shirt='#ff2e88',pants='#171c45',shoe='#f4f4ff'
function Avatar(){
 const body=useRef<THREE.Group>(null),torso=useRef<THREE.Group>(null),head=useRef<THREE.Group>(null),eyes=useRef<THREE.Group>(null),arm=useRef<THREE.Group>(null)
 const m=useRef({x:0,y:0,t:0}),wave=useRef(0),now=useRef(0)
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const f=(e:PointerEvent)=>{const k=e.pointerType==='touch'?.5:1;m.current={x:(e.clientX/innerWidth*2-1)*k,y:(e.clientY/innerHeight*2-1)*k,t:performance.now()}}
  addEventListener('pointermove',f);addEventListener('pointerdown',f);return()=>{removeEventListener('pointermove',f);removeEventListener('pointerdown',f)}},[])
 useFrame(({clock},dt)=>{const t=now.current=clock.elapsedTime,idle=performance.now()-m.current.t>2500,x=idle?0:m.current.x,y=idle?0:m.current.y
  const d=(o:THREE.Euler|THREE.Vector3,k:'x'|'y'|'z',v:number,s=4)=>{o[k]=THREE.MathUtils.damp(o[k],v,s,dt)}
  d(head.current!.rotation,'y',x*.6);d(head.current!.rotation,'x',y*.3)
  d(eyes.current!.position,'x',x*.035,9);d(eyes.current!.position,'y',-y*.025,9)
  d(torso.current!.rotation,'y',x*.2,2);d(body.current!.rotation,'z',-x*.04+Math.sin(t*.5)*.012,2)
  torso.current!.scale.z=1+Math.sin(t*1.8)*.025
  const w=t<wave.current;d(arm.current!.rotation,'z',w?2.4+Math.sin(t*10)*.3:.12,8)})
 return <group ref={body} position-y={-1.7} onClick={()=>{wave.current=now.current+2}}>
  {[-.22,.22].map(x=><group key={x}><C p={[x,.7,0]} r={.17} l={.85} c={pants}/><S p={[x,.13,.1]} r={.18} s={[1,.7,1.5]} c={shoe}/></group>)}
  <group ref={torso}>
   <C p={[0,1.75,0]} r={.42} l={.5} c={shirt}/>
   <mesh position={[0,2.13,.12]} rotation-x={1.2}><torusGeometry args={[.25,.022,8,32]}/><meshStandardMaterial color="#ffc857" metalness={.9} roughness={.25}/></mesh>
   <group position={[-.5,2.05,0]} rotation-z={-.12}><C p={[0,-.45,0]} r={.12} l={.75} c={skin}/></group>
   <group ref={arm} position={[.5,2.05,0]}><C p={[0,-.45,0]} r={.12} l={.75} c={skin}/></group>
   <group ref={head} position={[0,2.62,0]}>
    <S p={[0,0,0]} r={.38} c={skin}/><S p={[0,.17,-.05]} r={.39} s={[1.04,.75,1.04]} c="#1b1014"/>
    {[-.14,.14].map(x=><S key={x} p={[x,0,.34]} r={.065} s={[1,.8,.5]} c="#fff"/>)}
    <group ref={eyes}>{[-.14,.14].map(x=><S key={x} p={[x,0,.38]} r={.028} c="#111"/>)}</group>
    <mesh position={[0,-.15,.35]} rotation-z={Math.PI}><torusGeometry args={[.09,.014,8,24,Math.PI]}/><meshStandardMaterial color="#4a1f20"/></mesh>
   </group>
  </group>
 </group>}
export default function Hero3D({glb}:{glb:boolean}){
 const [gl,setGl]=useState<boolean|null>(null)
 useEffect(()=>{setGl(!!document.createElement('canvas').getContext('webgl2'))},[])
 return <div className="stage" aria-label="Personagem 3D de MDV City">{gl===false?<p>Seu navegador não suporta o personagem 3D.</p>:gl&&
  <Canvas shadows dpr={[1,1.5]} camera={{position:[0,0,5.6],fov:38}}>
   <ambientLight intensity={.7}/><directionalLight position={[3,4,4]} intensity={2} color="#ffd1a6" castShadow/>
   <pointLight position={[-3,1,1]} intensity={25} color="#20e3ff"/><pointLight position={[2,2,-2]} intensity={25} color="#ff2e88"/>
   {glb?<Suspense fallback={null}><Model/></Suspense>:<Avatar/>}<ContactShadows position={[0,-1.71,0]} opacity={.6} blur={2.5}/>
  </Canvas>}</div>}
