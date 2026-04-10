import "tailwindcss"
import Navbar from "../molecules/Navbar";
import Banner from "../molecules/Banner";
import descarga from "../images/descarga.webp"

function Main() {

    return(
        <div>
            <Navbar />

            <Banner />

            <section className="min-h-screen content-center">

                <div className="grid grid-cols-2 flex ">
                    <span className="justify-self-center">
                        <h3 className="text-2xl font-bold ">asdad</h3>
                        <p>jnsdfj jkewfnwef jnkejf</p>
                    </span>

                    <img src={descarga} alt="" className=""/>
                    
                </div>
            </section>
        </div>
    )
}

export default Main;