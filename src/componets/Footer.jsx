export default function Footer(){
    return (
        <>
        <div className="flex  flex-col  lg:flex-row md:flex-row  justify-center items-center w-full  bg-amber-500 footer">
           
           <div className="w-85 h-85  m-2 rounded-2xl text-center flex flex-col items-center justify-center text-amber-50">
            
        <p className="text-2xl border-b-2 p-2">
            phone
        </p>
        <div className="mt-5">
            <p> +255-679-004-071 </p>
            <p>+255-679-004-071</p>
            <p>+255-623-515-753</p>
        </div>
            
             </div>

           <div className="w-85 h-85 m-2 rounded-2xl text-center flex flex-col items-center justify-center text-amber-50">
            
                    <p className="text-2xl border-b-2 p-2">
            Social Links
        </p>
        <div className="mt-5">
            <p>Audx@instagram </p>
            <p>Audx@facebook</p>
            <p>Audx@tiktok</p>
        </div>

           </div>

           <div className="w-85 h-85  m-2 rounded-2xl text-center flex flex-col items-center justify-center text-amber-50">
            
                               <p className="text-2xl border-b-2 p-2">
            Other Links
        </p>
        <div className="mt-5">
            <p>Audx@email </p>
            <p>Audx@yahoo</p>
            <p>Audx@hotmail</p>
        </div>


            
             </div>

      


        </div>
        
        </>
    )
}