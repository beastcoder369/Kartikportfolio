import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';

const SkillOrb = ({ skill, position, index }) => {
    const meshRef = useRef();
    const textRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            // Orbit animation
            const time = state.clock.elapsedTime;
            const radius = 3 + Math.sin(time * 0.5 + index) * 0.5;
            const angle = (index / 33) * Math.PI * 2 + time * 0.2;
            const height = Math.sin(time * 0.3 + index) * 1.5;

            meshRef.current.position.x = Math.cos(angle) * radius;
            meshRef.current.position.z = Math.sin(angle) * radius;
            meshRef.current.position.y = position[1] + height;

            // Rotate the orb
            meshRef.current.rotation.y += 0.01;
            meshRef.current.rotation.x += 0.005;
        }

        if (textRef.current) {
            // Make text always face camera
            textRef.current.lookAt(state.camera.position);
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={meshRef} position={position}>
                {/* Skill Orb */}
                <mesh>
                    <icosahedronGeometry args={[0.3, 1]} />
                    <meshStandardMaterial
                        color={skill.color}
                        emissive={skill.color}
                        emissiveIntensity={0.5}
                        metalness={0.8}
                        roughness={0.2}
                    />
                </mesh>

                {/* Inner glow */}
                <mesh scale={0.8}>
                    <icosahedronGeometry args={[0.3, 1]} />
                    <meshBasicMaterial
                        color={skill.color}
                        transparent
                        opacity={0.3}
                    />
                </mesh>

                {/* Skill name */}
                <Text
                    ref={textRef}
                    position={[0, -0.6, 0]}
                    fontSize={0.15}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.02}
                    outlineColor="#000000"
                >
                    {skill.name}
                </Text>

                {/* Point light for glow effect */}
                <pointLight
                    position={[0, 0, 0]}
                    intensity={0.5}
                    distance={2}
                    color={skill.color}
                />
            </group>
        </Float>
    );
};

const Skills3D = ({ skills }) => {
    return (
        <group>
            {skills.map((skill, index) => (
                <SkillOrb
                    key={skill.name}
                    skill={skill}
                    position={[0, 0, 0]}
                    index={index}
                />
            ))}
        </group>
    );
};

export default Skills3D;
