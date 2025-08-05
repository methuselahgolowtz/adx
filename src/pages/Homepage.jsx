import Footer from "../componets/Footer";
import Heading from "../componets/heading";
import Home from "../componets/home";
import Maintainance from "../componets/maintainance";

export default function Homepage(){
    return (
        <>

        <div className="font-cavier">
        <Heading/>
        <Home/>
        <Maintainance/>
        <Footer/>

        </div>
        </>
    )
}