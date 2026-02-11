import React from 'react';
const banner1 = "https://i.ibb.co/ns51WjPK/banner3.png";
//const banner2 = "https://i.ibb.co/WWQJv6Nq/banner4.png";
// import banner1 from '../../images/banner3.png';
import banner2 from '../../images/banner4.png';
import Image from 'next/image';
import Link from 'next/link';

const Banner = () => {
    return (
        <div className="flex flex-col md:flex-row relative top-[-20px]">
            <div className="w-full md:w-1/2 p-2">
                <Link href="/pages/freshdeals">
                    <Image 
                        src={banner1} 
                        alt="Banner 1" 
                        width={1000} 
                        height={1000} 
                        className="w-full h-auto" 
                    />
                </Link>
            </div>
            <div className="w-full md:w-1/2 p-2">
                <Link href="/pages/freshdeals">
                    <Image 
                        src={banner2} 
                        alt="Banner 2" 
                        width={500} 
                        height={1000} 
                        className="w-full h-auto" 
                    />
                </Link>
            </div>
        </div>
    );
};

export default Banner;
