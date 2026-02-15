import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars, Environment } from '@react-three/drei';
import { motion } from 'framer-motion';
import IronManCharacter from '../models/KartikCharacter';
import Skills3D from '../models/Skills3D';
import { skills } from '../constants';

const Home = () => {
    const [screenSize, setScreenSize] = useState({
        isMobile: window.innerWidth < 768,
        isTablet: window.innerWidth >= 768 && window.innerWidth < 1024,
        scale: window.innerWidth < 768 ? 1.2 : 1.5,
        position: window.innerWidth < 768 ? [0, -0.5, 0] : [0, 0, 0]
    });

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            setScreenSize({
                isMobile: width < 768,
                isTablet: width >= 768 && width < 1024,
                scale: width < 768 ? 1.1 : (width < 1024 ? 1.3 : 1.5),
                position: width < 768 ? [0, -0.5, 0] : [0, 0, 0]
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section id="home" className="relative w-full h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-indigo-900 overflow-hidden">
            {/* 3D Canvas */}
            <Canvas className="absolute inset-0">
                <Suspense fallback={null}>
                    <PerspectiveCamera makeDefault position={[0, 2, screenSize.isMobile ? 10 : 8]} />
                    <OrbitControls
                        enableZoom={!screenSize.isMobile}
                        enablePan={false}
                        minDistance={5}
                        maxDistance={15}
                        minPolarAngle={Math.PI / 4}
                        maxPolarAngle={Math.PI / 2}
                    />

                    {/* Lighting */}
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1.5} />
                    <pointLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
                    <pointLight position={[10, -10, -5]} intensity={0.5} color="#3b82f6" />

                    {/* Stars background */}
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                    {/* Main Character */}
                    <IronManCharacter position={screenSize.position} scale={screenSize.scale} />

                    {/* Skills Orbs - Slightly reduced count or spread on mobile if needed, but Skills3D handles its own animation */}
                    {!screenSize.isMobile && <Skills3D skills={skills} />}

                    {/* Environment */}
                    <Environment preset="night" />

                    {/* Ground plane with grid */}
                    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
                        <planeGeometry args={[50, 50]} />
                        <meshStandardMaterial
                            color="#1a1a2e"
                            metalness={0.8}
                            roughness={0.2}
                            transparent
                            opacity={0.3}
                        />
                    </mesh>
                </Suspense>
            </Canvas>

            {/* Text Overlay */}
            <div className="absolute inset-0 pointer-events-none z-10">
                <div className="flex flex-col items-center justify-between h-full py-20 px-4">
                    <motion.div
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-red-500 via-yellow-500 to-red-600 bg-clip-text text-transparent px-2">
                            Hi, I'm Kartik
                        </h1>
                        <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-2 font-medium">
                            Full-Stack Developer
                        </p>
                        <p className="text-sm sm:text-base md:text-xl text-gray-400 max-w-md mx-auto leading-relaxed">
                            Equipped with the finest technology to solve complex problems
                        </p>
                    </motion.div>

                    <div className="flex flex-col items-center gap-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 1.5 }}
                            className="text-center text-gray-400 text-xs sm:text-sm md:text-base pointer-events-auto bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10"
                        >
                            <p className="mb-1">🚀 Click to Power Up!</p>
                            <p className="opacity-70">🖱️ Drag to explore {!screenSize.isMobile && '• Scroll to zoom'}</p>
                        </motion.div>

                        {/* Scroll Indicator */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 2 }}
                        >
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2"
                            >
                                <div className="w-1 h-1.5 sm:w-1 sm:h-2 bg-white/50 rounded-full" />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;
