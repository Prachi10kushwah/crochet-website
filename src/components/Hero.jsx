import React from 'react'

const Hero = () => {
  return (
    <section className='bg-[#fffaf5]'>
        <div className="mx-auto grid w-full items-center gap-10 px-10 py-12 md:grid-cols-2 lg:px-16 xl:px-20">

            {/* ----------- left Content ---------- */}
            <div>
                <p className='mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#c47f8]'>
                    Handmade • Creative • Beautiful
                </p>

                <h1 className='max-w-xl text-5xl font-semibold leading-tight text-[#5c4638] md:text-6xl lg:text-7xl'>
                    Where every loop
                    <span className='block text-[#c47f87]'> blooms</span>
                </h1>

                <p className="mt-6 max-w-lg text-lg leading-8 text-[#806b5d]">
                    Discover beautiful handmade crochet pieces, learn new
                    techniques, and share your own creations with the YarnBloom
                    community.
                </p>

                {/* ------------ Buttons------------------ */}
                <div className='mt-8 flex felx-wrap gap-4'>
                    <button className='rounded-full bg-[#c47f87] px-7 py-3.5 font-medium text-white transition hover:bg-[#b56f77]'>
                        Explore Shop
                    </button>
                    <button className='rounded-full bg-[#c47f87] px-7 py-3.5 font-medium text-white transition hover:bg-[#b56f77]'>
                        Start Learnig
                    </button>
                </div>
            </div>
            {/* --------------- Right Visual ------------------ */}
            <div className="flex justify-center">
                <div className="flex h-[380px] w-full max-w-[480px] items-center justify-center rounded-[2rem] bg-[#f4e5df]">
                    <div className="text-center">
                        <div className="text-8xl">🧶</div>

                        <p className="mt-4 text-lg font-medium text-[#5c4638]">
                            Made with love
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero
