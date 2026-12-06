import IconComponent from "../components/ui/IconComponent"
import { ButtonIcon } from "../components/ui/ButtonComponent";
import { LogIn, Dot } from "lucide-react";
import { FEATURELIST } from "../data/FeatuteLIst";

function LandingPage() {
    return (
        <main className="bg-black w-screen h-screen overflow-y-auto">
            <LandingNavbar/>
            <div className="flex flex-col my-15 p-2 gap-y-25 bg-black md:gap-y-50 lg:px-16 lg:py-16 xl:px-60 overflow-y-auto">
                <Hero/>
                <FeaturesSection/>
                <CTASection/>
            </div>
            <LandingFooter/>
        </main>
    )
}   

function Hero() {
    return (
        <main className="flex flex-col justify-center items-center gap-y-12 ">
              <span className="flex flex-row items-center justify-center px-3 py-1 text-xs text-cyan uppercase font-semibold border border-cyan rounded-full w-fit">                
                    <IconComponent icon={Dot}/>
                    Free · Open Source 
                </span>
              <header className="flex flex-col items-center gap-y-12 ">
                  <h1 className={`text-white text-4xl font-bold text-center tracking-wider md:text-6xl lg:text-8xl`}> Track every job. <br/> Land the <span className="text-gradient-blue"> right </span> one. </h1>
                  <p className="text-gray text-xs leading-relaxed text-center px-5 md:px-35 lg:px-60 md:text-lg"> A minimal job application tracker with AI-powered cover letters, follow-up reminders, and a Kanban board that keeps everything in one place. </p>
                  <CTAButtons/>
              </header>
        </main>
    )
}

function LandingNavbar() {
    return (
        // <nav className="bg-black flex flex-row justify-between py-5 px-10 border z-10 box-shadow-cyan-bottom sticky" >
        <nav className="flex flex-row z-10 box-shadow-cyan-bottom bg-transparent-black justify-between items-center px-5 py-4 border-b border-darkgray top-0 sticky w-full md:px-16">
            <div className="flex flex-row items-center gap-x-5">
                <IconComponent icon={"paper-plane.svg"} size={30} alt={"logo icon"}/>
                <p className="font-bold text-lg text-white"> Traba </p>
            </div>
            <button className="flex flex-row items-center rounded-lg py-2 px-4 gap-x-2 cursor-pointer border border-slate-200/20 transition hover:border-white">
                <IconComponent icon={"github.svg"} size={20} alt={"github icon"}/>
                <p className="text-white"> Github </p>
            </button>
        </nav>
    )
}

function CTAButtons({className}) {
    return (
        <div className={`flex flex-col w-full items-center justify-center gap-y-3 md:w-auto md:flex-row md:justify-between md:gap-x-3 md:gap-y-0 ${className}`}>
            <ButtonIcon
                iconOptions={{icon: LogIn, size: 20}}
                labelOptions={{label:"Get started free"}}
                buttonOptions={{
                    arialLabel:"get started free",
                    defaultStyle: true,
                    className:"bg-gradient-blue text-white py-3 px-5 shadow-1xl rounded-lg transition cyan-shadow hover:-translate-y-1 md:py-3 md:px-6",
                    href:"/login"
                }}
            />
        </div>
    )
}

function FeaturesSection() {
    return (
        <section className="flex flex-col md:px-5 justify-center gap-y-10">         
            <header className="flex flex-col justify-center gap-y-4 text-center">
                <h1 className="uppercase text-xs font-semibold text-cyan tracking-widest"> Features </h1>
                {/* ${robotoCondensed.className}  */}
                <h1 className={` text-xl text-white font-medium tracking-wider md:text-5xl `}>Everything you need to stay organized</h1>
            </header>
            <FeaturesList/>
        </section>
    )
}

function FeaturesList() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-slate-200/20 rounded-xl overflow-hidden">
            {FEATURELIST.map((item,index) => (
                <FeatureBox icon={item.icon} label={item.title} text={item.description} key={index}/>
            ))}
        </div>
    )
}

function FeatureBox({ icon: Icon, label, text, alt }) {
    return (
        <div className="flex flex-col bg-black transition hover:bg-gray-900 text-white p-6 border border-slate-200/20 cyan-shadow gap-y-4"> 
            <div className="flex justify-center border-cyan items-center p-2 rounded-lg w-fit ">  
                <IconComponent icon={Icon} alt={alt} size={16}/>
            </div>
            <h2 className={`text-md text-left font-semibold `}> {label} </h2>
            {/* ${robotoCondensed.className} */}
            <p className="text-xs text-gray leading-relaxed"> {text} </p>
        </div>
    )
}

function CTASection() {
    return (
        <section className="flex flex-col justify-center items-center">
            <header className="flex flex-col gap-y-5 items-center">
                {/* ${robotoCondensed.className} */}
                <h1 className={`text-xl text-white font-medium tracking-wider md:text-5xl  `}> Start tracking today </h1>
                <p className="text-gray text-lg leading-relaxed text-center md:px-60"> Free forever. No credit card. Built in the open. </p>
                <ButtonIcon                  
                    labelOptions={{label:"Create free account"}}
                    buttonOptions={{
                        arialLabel:"create free account",
                        href:"/login",
                        defaultStyle: true,
                        className:"bg-gradient-blue text-white py-3 px-5 shadow-1xl transition rounded-lg cyan-shadow hover:-translate-y-1 md:py-3 md:px-6 "
                    }}
                />
            </header>
        </section>    
    )
}

function LandingFooter() {
    return (
        <footer className="flex flex-col bg-dark-black justify-between items-center gap-y-5 p-5 border-top-color-gray md:flex-row md:px-16 md:py-8 md:gap-y-0">
            <Logo/>
            <Pages/>
            <p className="text-xs text-gray transition hover:text-white"> MIT Licensed</p>
        </footer>
    )
}

function Logo(){
    return (
        <div className="flex flex-row justify-between gap-x-2 items-center">
            <IconComponent icon={"/paper-plane.svg"}/>
            <h1 className="font-bold text-lg text-white"> Traba </h1>
        </div>
    )
}

function Pages() {
    return (
        <div className="flex flex-col justify-between text-center gap-x-10 gap-y-3 flex-col md:flex-row md:text-auto md:gap-y-0">
            <a className="text-sm cursor-pointer text-gray transition hover:text-white text-xs" href="https://github.com/AndriQuinn/ai-code-review-bot" target="_blank" > GitHub </a>
            <a className="text-sm cursor-pointer text-gray transition hover:text-white text-xs"> Privacy </a>
            <a className="text-sm cursor-pointer text-gray transition hover:text-white text-xs"> Terms </a>
        </div>
    )
}

export default LandingPage