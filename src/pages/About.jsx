import React from 'react';
import HomeScroller from '../components/HomeScroller';
import SideStarImg from '../assets/About/sidestar.png';
import SideTriangleImg from '../assets/About/sidetriangle.png'
import ToolImg from '../assets/About/toolimg.png'

const About = () => {
  return (
    <div className='w-full min-h-screen'>

      <section className="relative flex flex-col md:flex-row px-6 md:px-12 py-6 gap-8">

        <div className="absolute top-70 left-12 right-20 h-[2px] bg-gray-300"></div>

        {/* Left Side: Image + Heading */}
        <div className="w-full md:w-1/2 flex items-center md:items-start text-center md:text-left gap-6">
          <img
            src=""
            alt="star-img"
            className="w-24 h-24 mx-auto md:mx-0"
          />
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-700">
            About Us
          </h2>
        </div>

        {/* Right Side: Paragraphs */}
        <div className="relative w-full md:w-1/2 mt-10 flex flex-col gap-4 pl-6">
          {/* Gradient Border Left */}
          <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-pink-600 to-blue-400"></div>
          <p className='bg-gradient-to-r from-pink-600 to-blue-700 bg-clip-text text-transparent'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod non reiciendis nulla exercitationem, autem eius nostrum pariatur ducimus! Facere officia voluptate ex enim pariatur unde quia magnam sunt quas provident.
          </p>
          <p className='bg-gradient-to-r from-pink-500 to-blue-900 bg-clip-text text-transparent'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi accusantium eligendi sed voluptate quibusdam exercitationem veritatis impedit vel facere asperiores esse, doloremque temporibus blanditiis aspernatur laboriosam. Soluta architecto animi iste.
          </p>
        </div>

        {/* side star img */}
        <div>
          <img
            src={SideStarImg}
            alt="star"
            className="absolute top-35 right-0 w-30 md:w-46 opacity-80 pointer-events-none select-none"
          />
        </div>

      </section>

      {/* side triangle img */}
      <section className='relative flex flex-col md:flex-row border px-15 md:px-12 py-6 gap-8'>
        <img src={SideTriangleImg} alt="triangle" className='absolute top-45 right-300 select-none w-80' />
        <div className='flex flex-col border px-10 py-12 gap-5'>
          <img src={ToolImg} alt="toolImg" className='w-10 h-10 border p-2 border-xl bg-blue-300'/>
          <span className=''>10years of Expertise</span>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut sequi numquam enim expedita! Neque tenetur officia iste ea dolore explicabo, quis, id placeat blanditiis unde quisquam vel inventore fugit modi.</p>
        </div>
        <div className='flex flex-col border px-10 py-12 gap-5'>
          <img src={ToolImg} alt="toolImg" className='w-10 h-10 border p-2 border-xl bg-blue-300'/>
          <span className=''>10years of Expertise</span>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut sequi numquam enim expedita! Neque tenetur officia iste ea dolore explicabo, quis, id placeat blanditiis unde quisquam vel inventore fugit modi.</p>
        </div>
        <div className='flex flex-col border px-10 py-12 gap-5'>
          <img src={ToolImg} alt="toolImg" className='w-10 h-10 border p-2 border-xl bg-blue-300'/>
          <span className=''>10years of Expertise</span>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut sequi numquam enim expedita! Neque tenetur officia iste ea dolore explicabo, quis, id placeat blanditiis unde quisquam vel inventore fugit modi.</p>
        </div>
      </section>

    </div>
  );
};

export default About;
