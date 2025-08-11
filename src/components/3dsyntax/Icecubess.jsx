import React, { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export default function Icecubes(props) {
  const { nodes } = useGLTF('/icecubess.glb');

  // Shared physical material for all ice
  const iceMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      transmission: 0.9,               // Almost fully transparent
      thickness: 0.5,                  // Controls refraction depth
      roughness: 0.1,                 // Smooth surface
      clearcoat: 1,                    // Glossy reflection
      clearcoatRoughness: 0.04,
      metalness: 0,                  // Slightly non-metallic
      ior: 1.45,                       // Water index of refraction
      attenuationColor: new THREE.Color("lightblue"),
      attenuationDistance: 0.25,
      transparent: true,
      opacity: 1
    });
  }, []);

  // Dynamically build mesh list
  const iceMeshes = useMemo(() => {
    return Object.entries(nodes)
      .filter(([_, node]) => node.isMesh)
      .map(([name, meshNode]) => {
        const mesh = meshNode;
        return (
          <mesh
            key={name}
            geometry={mesh.geometry}
            position={mesh.position.toArray()}
            rotation={mesh.rotation.toArray()}
            scale={mesh.scale.toArray()}
            material={iceMaterial}
          />
        );
      });
  }, [nodes, iceMaterial]);

  return (
    <group {...props} dispose={null}>
      {iceMeshes}
    </group>
  );
}

// Preload GLB once
useGLTF.preload('/icecubess.glb');
