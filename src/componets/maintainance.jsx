import doctor from '../assets/images/maintan.jpeg';
import road from '../assets/images/road.jpeg';
import { FaArrowRightArrowLeft } from 'react-icons/fa6';
import { FaArrowAltCircleDown, FaArrowAltCircleRight } from 'react-icons/fa';

export default function Maintainance(){
    return (

        <>
        
        <div className="text-center justify-center flex items-center flex-col my-10 ">
            <p className="text-6xl font-milcora text-blue-950">computer Maintainance</p>
            <div className="w-full text-center lg:w-300 md:w-200 p-5 rounded-2xl  font-cabinet my-4">
            <p className="text-justify">"PC Doctors" is a common name used by various
                 businesses offering computer repair, IT support, and related technical services. 
                 These companies typically focus on diagnosing and fixing hardware and software 
                 issues for personal computers, laptops, and sometimes other devices like smartphones 
                 or tablets. Services often include:
                 Hardware Repairs: Fixing or replacing components like hard drives, motherboards, or screens,
                 Software Troubleshooting: Resolving operating system errors, removing viruses/malware, or reinstalling software,
                  Data Recovery: Retrieving lost or corrupted data from damaged drives,Upgrades: Installing new components like RAM or SSDs to improve performance,
                 etwork Setup: Configuring home or office networks, including Wi-Fi and security settings.
                 
                 </p>
           

            <div className='flex items-center justify-center my-4 p-4'>

                 <div className='w-full h-100 pc flex items-center justify-center rounded-2xl text-white text-4xl'>
                    <p className='flex cursor-pointer hover:text-amber-300  items-center justify-center'>
                        Moreinfo <span className='mx-2 cursor-pointer hover:text-amber-300'> <FaArrowAltCircleRight/> </span>
                    </p>
               </div>


            </div>

            </div>
        </div>


        {/* view route */}




     <div className="text-center justify-center flex items-center flex-col my-10 ">
            <p className="text-6xl font-milcora text-blue-950">Location/Mahali</p>
            <div className="w-full text-center lg:w-300 md:w-200 p-5 rounded-2xl  font-cabinet my-4">
            <p className="text-justify">
                Audx Electronics tunapatikana mkoani Dodoma, Tanzania Barabara ya sita karibu sana tukuhudumie
                ili uweze kupata huduma zetu za vifaa vya kelektroniki kama vile kompyuta, simu, chaji za pc pamoja
                na vifaa vingine vya kielektroniki. pia tunatoa hudumu za matengenezo ya kompyuta na simu
                pamoja na vifaa vingine vya kielektroniki. Mteja kwetu sisi ni mfalme karibu sana Audx Electronics 
                Tukuhudumie.
                 </p>
           

            <div className='flex items-center justify-center my-4 p-4'>

                 <div className='w-full h-100 pc2 flex items-center justify-center rounded-2xl text-white text-4xl'>
                    <p className='flex cursor-pointer hover:text-amber-300  items-center justify-center'>
                         <span className='mx-2 cursor-pointer hover:text-amber-300'> <FaArrowAltCircleRight/> </span>
                    </p>
               </div>


            </div>

            </div>
        </div>

        
        </>
    )
}