import { Suspense } from "react";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import CanvasLoader from "../Loader";

const Earth = () => {
	const earth = useGLTF("../planet/scene.gltf");
	return (
		<mesh>
			<primitive object={earth.scene} scale={2.6} position-y={0} />
		</mesh>
	);
};

// debounce: { scroll: 50, resize: 0 }

const EarthCanvas = () => {
	const reduceMotion = useReducedMotion();
	return (
		<Canvas
			shadows
			frameloop="demand"
			gl={{ preserveDrawingBuffer: true }}
			camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
		>
			<Suspense fallback={<CanvasLoader />}>
				<OrbitControls
					autoRotate={!reduceMotion}
					enableZoom={false}
					maxPolarAngle={Math.PI / 2}
					minPolarAngle={Math.PI / 2}
				/>

				<Earth />
			</Suspense>
		</Canvas>
	);
};

export default EarthCanvas;
