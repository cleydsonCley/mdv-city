'use client'
import {useFrame} from '@react-three/fiber'
import {useAnimations,useGLTF} from '@react-three/drei'
import {useEffect,useMemo,useRef} from 'react'
import * as THREE from 'three'
export default function Model(){
 const ref=useRef<THREE.Group>(null),{scene,animations}=useGLTF('/models/mdv-character.glb'),{actions,names}=useAnimations(animations,ref)
 const head=useMemo(()=>{let h:THREE.Object3D|undefined;scene.traverse(o=>{if(!h&&/head$/i.test(o.name))h=o});return h},[scene])
 const fit=useMemo(()=>{const b=new THREE.Box3().setFromObject(scene),s=3.2/(b.max.y-b.min.y||1);return {s,y:-1.7-b.min.y*s}},[scene])
 useEffect(()=>{actions[names[0]]?.play()},[actions,names])
 useFrame(({pointer},dt)=>{const still=matchMedia('(prefers-reduced-motion: reduce)').matches,x=still?0:pointer.x
  ref.current!.rotation.y=THREE.MathUtils.damp(ref.current!.rotation.y,x*.25,3,dt)
  if(head&&!names.length)head.rotation.y=THREE.MathUtils.damp(head.rotation.y,x*.5,4,dt)})
 return <group ref={ref} scale={fit.s} position-y={fit.y}><primitive object={scene}/></group>}
