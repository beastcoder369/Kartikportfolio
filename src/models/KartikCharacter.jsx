import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const IronManCharacter = ({ position = [0, 0, 0], scale = 1 }) => {
    const groupRef = useRef();
    const [hovered, setHovered] = useState(false);
    const [powerUp, setPowerUp] = useState(0);

    // Dynamic materials for Iron Man
    const ironRed = new THREE.MeshStandardMaterial({
        color: '#b91d1d',
        metalness: 0.8,
        roughness: 0.2,
    });
    const ironGold = new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        metalness: 0.9,
        roughness: 0.1,
    });
    const ironSilver = new THREE.MeshStandardMaterial({
        color: '#9ca3af',
        metalness: 0.9,
        roughness: 0.1,
    });
    const glowingBlue = new THREE.MeshStandardMaterial({
        color: '#60a5fa',
        emissive: '#60a5fa',
        emissiveIntensity: 2,
    });

    useFrame((state) => {
        if (groupRef.current) {
            // Heroic bobbing
            groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.15;

            // Subtle mechanical looking rotation
            groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.1;

            if (powerUp > 0) {
                setPowerUp(powerUp - 0.05);
            }
        }
    });

    useEffect(() => {
        document.body.style.cursor = hovered ? 'pointer' : 'auto';
    }, [hovered]);

    return (
        <group position={position} ref={groupRef}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <group
                    scale={scale}
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                    onClick={() => setPowerUp(2)}
                >
                    {/* --- HELMET --- */}
                    <group position={[0, 1.5, 0]}>
                        {/* Main Red Part */}
                        <mesh material={ironRed}>
                            <boxGeometry args={[0.5, 0.6, 0.5]} />
                        </mesh>
                        {/* Face Plate (Gold) */}
                        <mesh position={[0, 0, 0.06]} material={ironGold}>
                            <boxGeometry args={[0.4, 0.5, 0.4]} />
                        </mesh>
                        {/* Eyes (Glow) */}
                        <mesh position={[-0.12, 0.1, 0.26]} material={glowingBlue}>
                            <boxGeometry args={[0.12, 0.04, 0.02]} />
                        </mesh>
                        <mesh position={[0.12, 0.1, 0.26]} material={glowingBlue}>
                            <boxGeometry args={[0.12, 0.04, 0.02]} />
                        </mesh>
                    </group>

                    {/* --- TORSO --- */}
                    <group position={[0, 0.8, 0]}>
                        <mesh material={ironRed}>
                            <boxGeometry args={[0.7, 0.8, 0.4]} />
                        </mesh>
                        {/* Shoulders */}
                        <mesh position={[-0.4, 0.3, 0]} material={ironRed}>
                            <sphereGeometry args={[0.15, 16, 16]} />
                        </mesh>
                        <mesh position={[0.4, 0.3, 0]} material={ironRed}>
                            <sphereGeometry args={[0.15, 16, 16]} />
                        </mesh>

                        {/* ARC REACTOR */}
                        <mesh position={[0, 0.15, 0.21]}>
                            <circleGeometry args={[0.12, 32]} />
                            <meshStandardMaterial
                                color="#ffffff"
                                emissive="#60a5fa"
                                emissiveIntensity={hovered || powerUp > 0 ? 5 : 2}
                            />
                        </mesh>
                        <mesh position={[0, 0.15, 0.2]}>
                            <circleGeometry args={[0.15, 32]} />
                            <meshStandardMaterial color="#334155" />
                        </mesh>
                    </group>

                    {/* --- ARMS --- */}
                    {/* Left Arm */}
                    <group position={[-0.5, 0.8, 0]} rotation={[0, 0, powerUp > 0 ? -1.2 : 0.2]}>
                        <mesh position={[0, -0.3, 0]} material={ironRed}>
                            <boxGeometry args={[0.15, 0.6, 0.15]} />
                        </mesh>
                        <mesh position={[0, -0.6, 0]} material={ironGold}>
                            <boxGeometry args={[0.18, 0.2, 0.18]} />
                        </mesh>
                        {/* Repulsor Glow */}
                        <mesh position={[0, -0.7, 0.05]} material={glowingBlue}>
                            <sphereGeometry args={[0.05, 16, 16]} />
                        </mesh>
                    </group>

                    {/* Right Arm */}
                    <group position={[0.5, 0.8, 0]} rotation={[0, 0, powerUp > 0 ? 1.2 : -0.2]}>
                        <mesh position={[0, -0.3, 0]} material={ironRed}>
                            <boxGeometry args={[0.15, 0.6, 0.15]} />
                        </mesh>
                        <mesh position={[0, -0.6, 0]} material={ironGold}>
                            <boxGeometry args={[0.18, 0.2, 0.18]} />
                        </mesh>
                        {/* Repulsor Glow */}
                        <mesh position={[0, -0.7, 0.05]} material={glowingBlue}>
                            <sphereGeometry args={[0.05, 16, 16]} />
                        </mesh>
                    </group>

                    {/* --- LEGS --- */}
                    {/* Left Leg */}
                    <group position={[-0.2, 0.1, 0]}>
                        <mesh position={[0, -0.4, 0]} material={ironRed}>
                            <boxGeometry args={[0.2, 0.8, 0.2]} />
                        </mesh>
                        <mesh position={[0, -0.1, 0]} material={ironGold}>
                            <boxGeometry args={[0.22, 0.2, 0.22]} />
                        </mesh>
                        <mesh position={[0, -0.85, 0.05]} material={ironSilver}>
                            <boxGeometry args={[0.22, 0.1, 0.3]} />
                        </mesh>
                    </group>

                    {/* Right Leg */}
                    <group position={[0.2, 0.1, 0]}>
                        <mesh position={[0, -0.4, 0]} material={ironRed}>
                            <boxGeometry args={[0.2, 0.8, 0.2]} />
                        </mesh>
                        <mesh position={[0, -0.1, 0]} material={ironGold}>
                            <boxGeometry args={[0.22, 0.2, 0.22]} />
                        </mesh>
                        <mesh position={[0, -0.85, 0.05]} material={ironSilver}>
                            <boxGeometry args={[0.22, 0.1, 0.3]} />
                        </mesh>
                    </group>
                </group>
            </Float>

            {/* Lights attached to character */}
            <pointLight
                position={[0, 1, 0.5]}
                intensity={hovered || powerUp > 0 ? 3 : 1}
                color="#60a5fa"
                distance={3}
            />
            <pointLight
                position={[0, 1.5, 0.5]}
                intensity={2}
                color="#ffffff"
                distance={2}
            />
        </group>
    );
};

export default IronManCharacter;

