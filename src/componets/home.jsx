import image1 from "../assets/images/1.jpg";
import image2 from "../assets/images/2.jpg";
import image3 from "../assets/images/3.png";
import image4 from "../assets/images/4.jpg";
import image5 from "../assets/images/5.jpg";
import image6 from "../assets/images/6.jpg";
import image7 from "../assets/images/7.jpg";
import image8 from "../assets/images/8.jpg";
import image9 from "../assets/images/9.jpg";
import image10 from "../assets/images/1.jpg";
import { motion } from "framer-motion";





export default function Home() {

    const computers = [
        { id: 1, name: "Computer 1" },
        { id: 2, name: "Computer 2" },
        { id: 3, name: "Computer 3" },
    ]
    return (
        <>

            <div className="flex flex-col items-center justify-center text-xl my-4 font-cabinet">
                <p>Choose your Quality</p>
                <p className="text-center items-center flex justify-center p-3">Audx Electronics we offer Qualities products with minimal prices </p>
            </div>

            <div className="flex items-center justify-center text-4xl md:text-6xl lg:text-6xl text-blue-950 my-3 font-milcora  ">
                our Electronics
            </div>

            <div className="flex flex-wrap items-center justify-center">

                <motion.div
                    className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100 h-80 m-2 p-2 comp"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <img src={image1} />
                </motion.div>

                     <motion.div
                    className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100 h-80 m-2 p-2 comp"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <img src={image2} />
                </motion.div>

                  <motion.div
                    className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100 h-80 m-2 p-2 comp"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <img src={image3} />
                </motion.div>

               
                <motion.div
                    className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100 h-80 m-2 p-2 comp"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <img src={image4} />
                </motion.div>

                <div className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100  h-80 m-2 p-2 comp">
                    <img src={image5} />
                </div>

                <div className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100  h-80 m-2 p-2 comp">
                    <img src={image6} />
                </div>

                <div className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100  h-80 m-2 p-2 comp">
                    <img src={image7} />
                </div>
                <div className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100  h-80 m-2 p-2 comp">
                    <img src={image8} />
                </div>
                <div className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100  h-80 m-2 p-2 comp">
                    <img src={image9} />
                </div>
                <div className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100  h-80 m-2 p-2 comp">
                    <img src={image10} />
                </div>
                  <div className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100  h-80 m-2 p-2 comp">
                    <img src={image7} />
                </div>
                <div className="w-80 lg:w-100 md:w-100 rounded-2xl lg:h-100 md:h-100  h-80 m-2 p-2 comp">
                    <img src={image8} />
                </div>



            </div>

        </>
    )
}