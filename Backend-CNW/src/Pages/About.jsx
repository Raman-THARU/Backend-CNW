import React from 'react'

function About() {
return (
    <section className='min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 bg-stone-100 px-10 py-16'>
        
        {/* Image */}
        <img 
            src="/ali-moradi-2YqoWuYoFgI-unsplash.jpg" 
            alt="Interior Design" 
            className='w-full md:w-[450px] h-[500px] object-cover rounded-xl shadow-lg'
            />
        
         {/* About Us Content */}
        <div className='max-w-xl'>
            <h1 className='text-4xl font-bold mb-6'>
            About Us
        </h1>

        <p className='text-gray-600 leading-relaxed'>
            we are an interior design company that specializes in creating beautiful and functional spaces that reflect our clients' unique style and personality. Our team of experienced designers works closely with clients to understand their vision and bring it to life through innovative design solutions.
        </p> <br />

        <p className='text-gray-600 leading-relaxed'>
            Our services include space planning, furniture selection, color consultation, lighting design, and more. We pride ourselves on our attention to detail and commitment to delivering exceptional results that exceed our clients' expectations.
        </p>
        </div>
        
    </section>
)
}

export default About;