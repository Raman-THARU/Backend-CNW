import React from 'react'

function Contact() {

    const handleSubmit = (e) => {
        e.preventdefault();
        alert('Form Submitted Successfully!');
    };
    return (
        <section className='min-h-screen flex flex-col md:flex-row items-center justify-center gap-16 bg-stone-100 px-6 py-16'>

            {/* Contact Form */}
            <div className='w-full max-w-md'>
                <h1 className='text-4xl font-bold mb-6'>
                Contact Us
            </h1>

            <form 
                onSubmit={handleSubmit}
                className='flex flex-col gap-4 w-full max-w-md'
                >
                <input 
                    type="text" 
                    placeholder="Your Name"
                    className="border p-3 rounded-lg"
                    required
                />

                <input 
                    type="email" 
                    placeholder='Your Email'
                    className='border p-3 rounded-lg'
                    required
                />

                <textarea 
                    placeholder="Your Message"
                    className='border p-3 rounded-lg'
                    required
                />
                
                <button 
                    type='submit'
                    className='bg-[#252525] text-white px-6 py-3 rounded-md hover:bg-[#444444] transition-colors duration-300'
                    >
                    Send Message
                </button>
            </form>
            </div>

            <img 
                src="/jubeo-hernandez-dDWeZLYXrE8-unsplash.jpg" 
                alt="Contact" 
                className='w-full md:w-125 h-150 object-cover rounded-xl shadow-lg' />
            
        </section>
)
}

export default Contact;