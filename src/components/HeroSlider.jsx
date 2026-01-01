import { useRef, useState, useEffect } from 'react';

export default function HeroSlider() {
    const sliderRef = useRef(null);
    const beforeImgRef = useRef(null);
    const handleRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    const moveSlider = (clientX) => {
        if (sliderRef.current && beforeImgRef.current && handleRef.current) {
            const rect = sliderRef.current.getBoundingClientRect();
            const offsetX = clientX - rect.left;
            const width = rect.width;
            const percent = Math.max(0, Math.min(100, (offsetX / width) * 100));

            beforeImgRef.current.style.width = `${percent}%`;
            handleRef.current.style.left = `${percent}%`;
        }
    };

    // Mouse events
    const handleMouseMove = (e) => {
        if (isDragging || e.type === 'mousemove') {
            moveSlider(e.clientX);
        }
    };

    const handleMouseDown = () => setIsDragging(true);
    const handleMouseUp = () => setIsDragging(false);

    // Touch events
    const handleTouchMove = (e) => {
        e.preventDefault();
        moveSlider(e.touches[0].clientX);
    };

    useEffect(() => {
        if (isDragging) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
            return () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
            };
        }
    }, [isDragging]);

    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="flex justify-between items-end mb-8 md:mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                        TRANSFORMING<br />REALITY
                    </h2>
                    <p className="font-mono text-[10px] md:text-xs text-gray-500 max-w-xs text-right">
                        Geser slider untuk melihat proses konstruksi ke hasil akhir.
                    </p>
                </div>

                <div
                    ref={sliderRef}
                    className="relative w-full h-[40vh] md:h-[60vh] overflow-hidden cursor-ew-resize group shadow-lg select-none"
                    onMouseMove={handleMouseMove}
                    onMouseDown={handleMouseDown}
                    onTouchMove={handleTouchMove}
                >
                    {/* After Image (Background) */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000')" }}
                    >
                        <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-white px-2 py-1 md:px-3 font-mono text-[10px] md:text-xs font-bold">
                            AFTER
                        </div>
                    </div>

                    {/* Before Image (Clipped) */}
                    <div
                        ref={beforeImgRef}
                        className="absolute inset-0 bg-cover bg-center border-r-2 border-accent z-10"
                        style={{
                            backgroundImage: "url('https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=2000')",
                            filter: 'grayscale(100%)',
                            width: '50%'
                        }}
                    >
                        <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-black text-white px-2 py-1 md:px-3 font-mono text-[10px] md:text-xs font-bold">
                            BEFORE
                        </div>
                    </div>

                    {/* Handle */}
                    <div
                        ref={handleRef}
                        className="absolute top-1/2 w-10 h-10 md:w-12 md:h-12 bg-accent rounded-full flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none mix-blend-difference text-white shadow-lg"
                        style={{ left: '50%' }}
                    >
                        <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 256 256">
                            <path d="M136,40V216a8,8,0,0,1-16,0V40a8,8,0,0,1,16,0ZM96,120H51.31l18.35-18.34a8,8,0,0,0-11.32-11.32l-32,32a8,8,0,0,0,0,11.32l32,32a8,8,0,0,0,11.32-11.32L51.31,136H96a8,8,0,0,0,0-16Zm133.66,2.34-32-32a8,8,0,0,0-11.32,11.32L204.69,120H160a8,8,0,0,0,0,16h44.69l-18.35,18.34a8,8,0,0,0,11.32,11.32l32-32A8,8,0,0,0,229.66,122.34Z" />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
