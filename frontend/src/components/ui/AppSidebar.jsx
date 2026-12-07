// import "@/app/globals.css";
import { ButtonIcon } from "./ButtonComponent";
import { LayoutGrid, ChartBarBig, PencilLine, Settings, BadgeQuestionMark } from "lucide-react";
import IconComponent from "./IconComponent";
import { useLocation } from "react-router-dom";

export default function AppSideBar() {
    return(
        <aside className="hidden lg:flex flex-col justify-between px-5 py-10 bg-white  col-span-1 max-h-screen">
            <div className="flex flex-col items-between bg-white col-span-1 gap-y-16">
                <Logo/>
                <Menu/>
            </div>
            <ProfileBar/>
        </aside>
    )
}

function Logo() {
    return (
        <div className="flex flex-row justify-center gap-x-2 items-center">
            <IconComponent icon={"/paper-plane.svg"}/>
            <h1 className="font-bold text-lg text-black"> Traba </h1>
        </div>
    )
}

function Menu() {

    const { pathname } = useLocation();

    return (
        <div className="flex flex-col items-start justify-center gap-y-10 w-full">
            <div className="flex flex-col gap-y-2 items-start w-full">
                <h2 className="text-gray text-xs font-semibold uppercase mb-2"> Menu </h2>
                <ButtonIcon 
                    buttonOptions={{
                        href: "/dashboard", 
                        className: `px-2 rounded-md py-1 text-md justify-start w-full ${ pathname === "/dashboard" ? "bg-active-nav text-blue": "text-gray transition hover:bg-slate-50 hover:text-black"}`,
                        defaultStyle: true,
                        arialLabel: "go to dashboard"
                    }}
                    labelOptions={{label: "Dashboard" }} 
                    iconOptions={{icon: LayoutGrid, size: 16}}    
                />
                <ButtonIcon 
                    buttonOptions={{
                        href: "/applications", 
                        className: `px-2 rounded-md py-1 text-md justify-start w-full ${ pathname.startsWith("/applications") ? "bg-active-nav text-blue": "text-gray transition hover:bg-slate-50 hover:text-black"}`,
                        defaultStyle: true,
                        arialLabel: "go to applications"
                    }}
                    labelOptions={{label: "Applications" }} 
                    iconOptions={{icon: ChartBarBig, size: 16}}    
                />
                <ButtonIcon 
                    buttonOptions={{
                        href: "/cover-letter",
                        className: `px-2 rounded-md py-1 text-md justify-start w-full ${ pathname === "/cover-letter" ? "bg-active-nav text-blue": "text-gray transition hover:bg-slate-50 hover:text-black"}`,
                        defaultStyle: true,
                        arialLabel: "go to cover letter"
                    }}
                    labelOptions={{label: "Cover Letter" }} 
                    iconOptions={{icon: PencilLine, size: 16}}    
                />
            </div>
            <div className="flex flex-col gap-y-3 items-start w-full">
                <h2 className="text-gray text-xs uppercase mb-2"> Account </h2>
                <ButtonIcon 
                    buttonOptions={{
                        href: "/settings", 
                        className: `px-2 rounded-md py-1 text-md justify-start w-full ${ pathname === "/settings" ? "bg-active-nav text-blue": "text-gray transition hover:bg-slate-50 hover:text-black"}`,
                        defaultStyle: true,
                        arialLabel: "go to settings"
                    }}
                    labelOptions={{label: "Settings" }} 
                    iconOptions={{icon: Settings, size: 16}}    
                />
            </div>
        </div>
    )
}

function ProfileBar() {

    const user  = false

    return (
        user ? 
            <div className="flex flex-row p-2 border border-slate-200 rounded-xl">
                <div className="flex flex-col justify-center me-2   ">
                    {user?.avatar_url ?
                        <img src={"github.svg"} className="rounded-full" alt="profile picture" width={30} height={30}/>
                        :
                        <IconComponent icon={BadgeQuestionMark} size={30}/>
                    }
                </div>
                {/* ${robotoCondensed} */}
                <div className={`flex flex-col items-start justify-start `}>
                    <h2 className="text-md font-semibold"> {"John Doe"}</h2>
                    <h3 className="text-xs text-gray"> {"johndoe@testing.com"}</h3>
                </div>
            </div>
            :
            <SimpleSkeletonLoader/>
    )
}

function SimpleSkeletonLoader(){
    return (
        <div className="flex flex-row rounded-xl animate-pulse">
            <div className="h-10 bg-gray-200 rounded w-full"></div>
        </div>
    )
}