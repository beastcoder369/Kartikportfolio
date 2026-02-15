import { motion } from 'framer-motion';
import { story, experiences } from '../constants';

const About = () => {
    return (
        <section id="about" className="relative min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-gray-900 py-20 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        My Journey
                    </h2>
                    <p className="text-xl text-gray-300">{story.intro}</p>
                </motion.div>

                {/* Story Timeline */}
                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 hidden lg:block" />

                    {story.journey.map((chapter, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`relative mb-12 lg:mb-20 flex flex-col ${index % 2 === 0 ? 'lg:items-end' : 'lg:items-start'}`}
                        >
                            <div className={`w-full lg:w-[45%] ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                                <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 backdrop-blur-md border border-purple-500/20 rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-purple-500/30 transition-all duration-300 hover:scale-[1.03]">
                                    <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 text-cyan-400">
                                        {chapter.phase}
                                    </h3>
                                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">{chapter.content}</p>
                                </div>
                            </div>

                            {/* Timeline Dot */}
                            <div className="hidden lg:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full border-4 border-gray-900 shadow-lg shadow-purple-500/50 z-20" />
                        </motion.div>
                    ))}
                </div>

                {/* Experience Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-20"
                >
                    <h3 className="text-3xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        Professional Experience
                    </h3>

                    <div className="grid gap-8">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                viewport={{ once: true }}
                                className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300 hover:scale-[1.02]"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                    <div>
                                        <h4 className="text-2xl font-bold text-cyan-400 mb-2">{exp.title}</h4>
                                        <p className="text-xl text-purple-300">{exp.company}</p>
                                    </div>
                                    <div className="mt-2 md:mt-0 text-gray-400">
                                        <p className="font-semibold">{exp.duration}</p>
                                        <p className="text-sm">{exp.location}</p>
                                    </div>
                                </div>

                                <ul className="space-y-2">
                                    {exp.responsibilities.map((resp, idx) => (
                                        <li key={idx} className="flex items-start text-gray-300">
                                            <span className="text-cyan-400 mr-2 mt-1">▹</span>
                                            <span>{resp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
