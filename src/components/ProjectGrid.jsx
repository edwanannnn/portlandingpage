import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectGrid({ projects }) {
    const [activeProject, setActiveProject] = useState(null);
    const [filter, setFilter] = useState('all');
    const modalRef = useRef(null);
    const projectRefs = useRef([]);

    // Filter projects based on selected category
    const filteredProjects = filter === 'all'
        ? projects
        : projects.filter(p => p.category === filter);

    // Open modal with GSAP animation
    const openModal = (project) => {
        setActiveProject(project);
        document.body.style.overflow = 'hidden';

        // Hide header
        const header = document.getElementById('main-header');
        if (header) {
            header.style.transform = 'translateY(-100%)';
        }

        // Animate modal
        if (modalRef.current) {
            gsap.to(modalRef.current, {
                y: 0,
                duration: 0.6,
                ease: "power4.out"
            });
        }
    };

    // Close modal
    const closeModal = () => {
        if (modalRef.current) {
            gsap.to(modalRef.current, {
                y: '100%',
                duration: 0.5,
                ease: "power4.in",
                onComplete: () => {
                    setActiveProject(null);
                    document.body.style.overflow = 'auto';

                    // Show header
                    const header = document.getElementById('main-header');
                    if (header) {
                        header.style.transform = 'translateY(0)';
                    }
                }
            });
        }
    };

    // GSAP scroll animations for project cards
    useEffect(() => {
        projectRefs.current.forEach((project, index) => {
            if (project) {
                gsap.from(project, {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: project,
                        start: "top 95%",
                    }
                });
            }
        });
    }, [filteredProjects]);

    // Scroll to contact section from modal
    const scrollToContact = () => {
        closeModal();
        setTimeout(() => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        }, 600);
    };

    return (
        <>
            <section id="work" className="py-16 md:py-24 px-6 md:px-12 bg-pure-white">
                <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 md:mb-16 border-b border-grid-line pb-8 gap-4">
                    <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">WORK</h2>

                    {/* Smart Filter */}
                    <div className="flex flex-wrap gap-4 md:gap-6 font-mono text-[10px] md:text-xs uppercase">
                        <button
                            onClick={() => setFilter('all')}
                            className={`transition-colors ${filter === 'all' ? 'text-black underline underline-offset-4' : 'text-gray-400 hover:text-black'}`}
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter('residential')}
                            className={`transition-colors ${filter === 'residential' ? 'text-black underline underline-offset-4' : 'text-gray-400 hover:text-black'}`}
                        >
                            Residential
                        </button>
                        <button
                            onClick={() => setFilter('commercial')}
                            className={`transition-colors ${filter === 'commercial' ? 'text-black underline underline-offset-4' : 'text-gray-400 hover:text-black'}`}
                        >
                            Commercial
                        </button>
                    </div>
                </div>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 md:gap-y-24 md:gap-x-12">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            ref={(el) => (projectRefs.current[index] = el)}
                            className={`project-card group cursor-pointer ${index % 2 === 1 ? 'md:mt-24' : ''}`}
                            onClick={() => openModal(project)}
                        >
                            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 mb-4 md:mb-6">
                                <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-black/30 flex items-center justify-center">
                                    <div className="bg-white text-black px-4 py-2 md:px-6 md:py-3 rounded-full font-mono text-[10px] md:text-xs uppercase font-bold tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-xl">
                                        Lihat Detail
                                    </div>
                                </div>
                                <img
                                    src={project.images.main}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    alt={project.title}
                                    loading="lazy"
                                />
                            </div>
                            <div className="flex justify-between items-start border-t border-black pt-3 md:pt-4">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-bold mb-1">{project.title}</h3>
                                    <p className="font-mono text-[10px] md:text-xs text-gray-500">{project.location}</p>
                                </div>
                                <div className="text-right font-mono text-[10px] md:text-xs text-gray-500 space-y-1">
                                    <p>{project.size}</p>
                                    <p>{project.status}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Project Detail Modal */}
            {activeProject && (
                <div
                    ref={modalRef}
                    className="fixed inset-0 bg-white z-[9999] overflow-y-auto"
                    style={{ transform: 'translateY(100%)' }}
                >
                    {/* Close Button - Large & Mobile-Friendly */}
                    <button
                        onClick={closeModal}
                        className="fixed top-6 right-6 z-50 bg-black text-white w-14 h-14 md:w-12 md:h-12 rounded-full flex items-center justify-center hover:bg-accent transition-colors shadow-xl"
                        aria-label="Close modal"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    <div className="modal-content min-h-screen">
                        {/* Modal Hero Image */}
                        <div className="w-full h-[40vh] md:h-[60vh] relative">
                            <img
                                src={activeProject.images.main}
                                className="w-full h-full object-cover"
                                alt={activeProject.title}
                            />
                            <div className="absolute inset-0 bg-black/30 flex items-end p-6 md:p-12">
                                <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tighter">
                                    {activeProject.title}
                                </h1>
                            </div>
                        </div>

                        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24 grid grid-cols-1 md:grid-cols-3 gap-12">
                            {/* Sidebar Info */}
                            <div className="col-span-1 space-y-8 border-b md:border-b-0 md:border-r border-grid-line pb-12 md:pb-0">
                                <div>
                                    <p className="font-mono text-xs text-gray-500 uppercase mb-2">Location</p>
                                    <p className="text-xl font-bold">{activeProject.location}</p>
                                </div>
                                <div>
                                    <p className="font-mono text-xs text-gray-500 uppercase mb-2">Year</p>
                                    <p className="text-xl font-bold">{activeProject.year}</p>
                                </div>
                                <div>
                                    <p className="font-mono text-xs text-gray-500 uppercase mb-2">Size</p>
                                    <p className="text-xl font-bold">{activeProject.size}</p>
                                </div>
                                <div>
                                    <p className="font-mono text-xs text-gray-500 uppercase mb-2">Scope</p>
                                    <p className="text-xl font-bold">Architecture, Interior, Build</p>
                                </div>

                                <button
                                    onClick={scrollToContact}
                                    className="w-full bg-black text-white py-4 font-mono text-xs uppercase hover:bg-accent transition-colors mt-8"
                                >
                                    Inquire About This Style
                                </button>
                            </div>

                            {/* Content & Gallery */}
                            <div className="col-span-1 md:col-span-2 space-y-12">
                                <div>
                                    <h3 className="text-2xl font-bold mb-4">Project Overview</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {activeProject.description}
                                    </p>
                                </div>

                                {/* Additional Images Grid */}
                                <div className="grid grid-cols-1 gap-6">
                                    <img
                                        src={activeProject.images.gallery[0]}
                                        className="w-full h-[300px] md:h-[500px] object-cover bg-gray-100"
                                        alt={`${activeProject.title} detail 2`}
                                        loading="lazy"
                                    />
                                    <div className="grid grid-cols-2 gap-6">
                                        <img
                                            src={activeProject.images.gallery[1]}
                                            className="w-full h-[200px] md:h-[300px] object-cover bg-gray-100"
                                            alt={`${activeProject.title} detail 3`}
                                            loading="lazy"
                                        />
                                        <img
                                            src={activeProject.images.gallery[2]}
                                            className="w-full h-[200px] md:h-[300px] object-cover bg-gray-100"
                                            alt={`${activeProject.title} detail 4`}
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Close Bar (Bottom) */}
                    <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 z-50">
                        <button
                            onClick={closeModal}
                            className="w-full bg-black text-white py-4 font-mono text-xs uppercase tracking-widest"
                        >
                            Close Details
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
