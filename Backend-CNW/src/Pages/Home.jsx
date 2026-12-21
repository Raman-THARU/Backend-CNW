import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className='relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-stone-100 text-center px-6'>

            {/* Background Image */}
            <div className="absolute inset-0 bg-[url('/lissete-laverde-IasufmY1eYo-unsplash.jpg')] bg-cover bg-center blur-sm scale-105"></div>

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black opacity-50"></div>
        
            {/* Content */}
            <div className='relative z-10 text-white'>
                <h1 className='text-5xl font-bold mb-4'>
                    Designing Spaces That Insipre
                </h1>

                <p className='text-white mb-6'>
                    Creating beautiful and functional spaces that reflect your unique style and personality.
                </p>

            <Link
                to="/about"
                className='bg-[#252525] text-white px-6 py-3 rounded-md hover:bg-[#444444] transition-colors duration-300'
            >
                Explore More
            </Link>

            </div>
        
    </section>
);
}

export default Home;