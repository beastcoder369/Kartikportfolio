import { motion } from 'framer-motion';
import { upcomingProjects } from '../constants';

const UpcomingProjectCard = ({ project, index }) => {
    const statusColors = {
        'Planning': 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30',
        'In Development': 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
        'Testing': 'from-green-500/20 to-emerald-500/20 border-green-500/30',
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, rotateZ: 2 }}
            className="relative bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg border border-indigo-500/30 rounded-2xl p-6 md:p-8 shadow-2xl hover:shadow-indigo-500/30 transition-all duration-300 overflow-hidden"
        >
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 animate-pulse" />

            <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        {project.title}
                    </h3>
                    <span className={`px-3 py-1 bg-gradient-to-r ${statusColors[project.status]} border rounded-full text-xs font-semibold text-white whitespace-nowrap ml-2`}>
                        {project.status}
                    </span>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

                <div className="mb-4">
                    <h4 className="text-sm font-semibold text-cyan-400 mb-3">Planned Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                            <motion.span
                                key={idx}
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full text-sm text-gray-300"
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </div>
                </div>

                {/* Progress indicator */}
                <div className="mt-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">Progress</span>
                        <span className="text-sm text-cyan-400 font-semibold">
                            {project.status === 'Planning' ? '10%' : project.status === 'In Development' ? '45%' : '80%'}
                        </span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-2 overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                                width: project.status === 'Planning' ? '10%' : project.status === 'In Development' ? '45%' : '80%'
                            }}
                            transition={{ duration: 1, delay: 0.5 }}
                            viewport={{ once: true }}
                            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                        />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const UpcomingProjects = () => {
    return (
        <section id="upcoming" className="relative min-h-screen bg-gradient-to-b from-purple-900 via-gray-900 to-indigo-900 py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Upcoming Projects
                    </h2>
                    <p className="text-xl text-gray-300">
                        What I'm working on next 🚀
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {upcomingProjects.map((project, index) => (
                        <UpcomingProjectCard key={index} project={project} index={index} />
                    ))}
                </div>

                {/* Call to Action */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-lg border border-purple-500/30 rounded-2xl p-8 md:p-12"
                >
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                        Have an Idea for Collaboration?
                    </h3>
                    <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                    </p>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 rounded-lg transition-all duration-300 text-white font-semibold"
                    >
                        Let's Talk
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default UpcomingProjects;
