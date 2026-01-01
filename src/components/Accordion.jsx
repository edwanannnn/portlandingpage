import { useState } from 'react';

const expertiseData = [
    {
        id: 1,
        number: '01',
        title: 'Design & Build',
        description: 'Paket terima kunci (Turnkey Solution). Mulai dari desain arsitektur, perhitungan struktur, hingga pelaksanaan konstruksi fisik. Garansi struktur 10 tahun.'
    },
    {
        id: 2,
        number: '02',
        title: 'Interior Fit-Out',
        description: 'Produksi furniture custom (Built-in) di workshop sendiri. Pemasangan lantai, plafon, dan lighting dengan presisi milimeter.'
    },
    {
        id: 3,
        number: '03',
        title: 'Feasibility Study',
        description: 'Studi kelayakan lahan sebelum membangun. Analisis zoning, koefisien dasar bangunan (KDB), dan estimasi budget awal (RAB) untuk memaksimalkan ROI properti Anda.'
    }
];

export default function Accordion() {
    const [activeId, setActiveId] = useState(null);

    const toggleAccordion = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    return (
        <section id="expertise" className="py-16 md:py-24 px-6 md:px-12 bg-pure-white">
            <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                <div className="w-full md:w-1/3">
                    <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-4 md:mb-6">
                        WHAT<br />WE DO
                    </h2>
                    <p className="text-gray-500 text-sm md:text-lg leading-relaxed">
                        Integrated Design-Build Solution. From conceptual sketches to final handover.
                    </p>
                </div>

                <div className="w-full md:w-2/3">
                    {expertiseData.map((item, index) => (
                        <div key={item.id} className="border-t border-grid-line">
                            <button
                                onClick={() => toggleAccordion(item.id)}
                                className="accordion-btn w-full py-6 md:py-8 flex justify-between items-center text-left hover:text-gray-600 transition-colors gap-6"
                            >
                                <span className="text-xl md:text-3xl font-bold">
                                    {item.number} / {item.title}
                                </span>
                                <svg
                                    className={`w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 shrink-0 ${activeId === item.id ? 'rotate-45' : ''
                                        }`}
                                    fill="currentColor"
                                    viewBox="0 0 256 256"
                                >
                                    <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" />
                                </svg>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${activeId === item.id ? 'max-h-96' : 'max-h-0'
                                    }`}
                            >
                                <p className="pt-4 pb-8 text-gray-500 max-w-xl text-sm md:text-base leading-loose">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                    <div className="border-t border-grid-line"></div>
                </div>
            </div>
        </section>
    );
}
