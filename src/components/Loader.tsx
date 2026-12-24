import { Html } from "@react-three/drei";

// Shown in the 3D scene while the Earth model loads.
const Loader = () => (
	<Html center>
		<span className="canvas-loader block" role="status" aria-label="Loading 3D model" />
	</Html>
);

export default Loader;
