import { FaComputer } from "react-icons/fa6";

export default function Heading(){
    return (

        <>
        <div className="heading  flex justify-center items-center p-2 bg-blue-950 text-white">
            
            <div className="text-xl p-2 flex flex-col items-center justify-center">
                <p className="animate-pulse delay-100 audx md:text-6xl lg:text-8xl font-milcora text-4xl text-amber-50"> Audx Electronics &</p>
                <p className="font-cabinet text-amber-50 uppercase text-xl lg:text-4xl md:text-3xl flex "> <span className="mx-2 text-white my-1 font-micora"> <FaComputer/> </span>computer maintainance</p>
            </div>
            
             </div>
        </>
    )
}