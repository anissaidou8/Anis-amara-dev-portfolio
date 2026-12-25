// import { Canvas, useFrame, useLoader } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import { TextureLoader } from "three";
// import { useRef } from "react";

// import earthTexture from "my-portfolio/src/assets/earth/earth.png"

// function Globe() {

//   const mesh = useRef();

//   const texture = useLoader(TextureLoader, earthTexture);

//   useFrame(() => {
//     mesh.current.rotation.y += 0.003;
//   });

//   return (

//     <mesh ref={mesh}>

//       <sphereGeometry args={[2, 64, 64]} />

//       <meshStandardMaterial map={texture} />

//     </mesh>

//   );

// }

// function Earth() {

//   return (

//     <div className="earth">

//       <Canvas camera={{ position: [0, 0, 5] }}>

//         <ambientLight intensity={2} />

//         <directionalLight position={[5,5,5]} intensity={2} />

//         <Globe />

//         <OrbitControls
//           enableZoom={false}
//           enablePan={false}
//           autoRotate
//           autoRotateSpeed={1.5}
//         />

//       </Canvas>

//     </div>

//   );

// }

// export default Earth;