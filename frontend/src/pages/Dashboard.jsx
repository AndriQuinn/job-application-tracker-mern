// import "@/app/globals.css";
import IconComponent from "../components/ui/IconComponent";
import AppSideBar from "../components/ui/AppSidebar";
import { ArrowUp} from "lucide-react";
import { Plus, Folder, Clock, Activity, Coffee } from "lucide-react";
// import { getApplicationStats, getRecentApplication } from "@/lib/dal";
import { StatusIndicatorComponent } from "../components/ui/Status";
import { Suspense } from "react";
import { ButtonIcon } from "../components/ui/ButtonComponent";

export default function DashBoardPage() {

    const userStat = {
        "allTime": {
            "applied": 8,
            "interview": 0,
            "offer": 0,
            "rejected": 0,
            "total": 8
        },
        "weekly": {
            "applied": 8,
            "interview": 0,
            "offer": 0,
            "rejected": 0,
            "total": 8
        }
    }
    
    return (
        <div className="grid grid-cols-1 lg:grid-cols-6 bg-slate-50 min-h-screen">
            {/* <MobileNavbar/> */}
            <AppSideBar/>
            <DashBoardContent name={ "John Doe"} userStat={userStat}/>
        </div>
    )
}

function DashBoardContent({ name, userStat}) {
    
    return (
        <main className="flex flex-col px-3 py-12 gap-y-8 min-[400px]:px-10 min-[600px]:px-32 md:px-8 lg:col-span-5">

            <header className="flex flex-row justify-between items-center">
                <div className="flex flex-col gap-y-1">
                    {/* ${robotoCondensed} */}
                    <h1 className={`text-black text-2xl font-semibold  `}> Dashboard</h1>
                    <h2 className="text-gray text-sm"> Welcome back, <span className="capitalize"> {name} </span> </h2>
                </div>
                <ButtonIcon 
                    buttonOptions={{
                        href: "/add-application", 
                        className: "px-4 py-2 text-white font-semibold rounded-lg bg-gradient-blue hidden lg:block",
                        arialLabel: "add application"
                    }} 
                    iconOptions={{icon: Plus, size: 20}} 
                    labelOptions={{label: "Add application"}}
                />
            </header>

            <MetricSection userStat={userStat}/>

            <div className="grid grid-cols-1 gap-2 lg:grid-cols-6 lg:gap-x-8">
                <RecentActivitiesSection/>
                <PipelineSection allTime={userStat.allTime}/>
            </div>

        </main>
    )
}

// ========== Page Sections ==========

function MetricSection({userStat}) {

    const { allTime, weekly } = userStat
    const responseRate = Math.round( ((allTime.interview + allTime.offer + allTime.rejected) / allTime.total) * 100) ?? 0

    const totalApplied = allTime.applied + allTime.interview + allTime.rejected

    return (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-x-5 ">
            <MetricCard icon={Folder} label="Total applied" value={totalApplied.toString()} report={weekly.total - allTime.offer}/>
            <MetricCard icon={Clock} label="Interviews" value={allTime.interview.toString()} report={weekly.interview}/>
            <MetricCard icon={Activity} label="Response rate" value={`${Number.isNaN(responseRate) ? "-_-" : responseRate.toString()} `}/>
            <MetricCard icon={Coffee} label="Offers" value={allTime.offer.toString()} report={weekly.offer}/>
        </section>
    )
}

function MetricCard({ icon, label, value, report = 0 }) {
    return (
        <div className="flex flex-col items-start gap-y-2 bg-white p-5 rounded-xl border border-slate-200">
            <div className="flex flex-row text-gray items-center" >
                <IconComponent icon={icon} className="me-1" size={12}/>
                {/* ${robotoCondensed} */}
                <h2 className={`text-xs `}> {label} </h2>
            </div>
            <h3 className="text-3xl font-semibold"> {(value) ? value : "-.-"} </h3>
            <h3 className={`text-xs ${report > 0 ? "text-green-700" : "text-gray/80 "}`}> 
                {(report) > 0 ? 
                <span className="flex flex-row items-center gap-x-1">
                    <IconComponent icon={ArrowUp} size={14}/> {report + " this week" }
                </span>
                : 
                ""} 
            </h3>
        </div>
    )
}

function RecentActivitiesSection() {

    const recentApplications = [{"application_id":"bf909585-452f-4567-b22c-3444ebaa8914","company":"Calamba Medical Center","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T09:25:14.079541+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"Crossing, 26 Asian Highway, Calamba","referral":""},{"application_id":"2790f1f4-5f4f-4439-b32b-143a718d4ec6","company":"TheOrange.Design","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T07:25:24.180103+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"MARINIG, CABUYAO, LAGUNA","referral":""},{"application_id":"7b2d5825-b40c-4bb5-a9e5-9bf2f67cecef","company":"Exceed Digital Solutions","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:58:56.921103+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"55 Rizal Blvd, City of Santa Rosa, Laguna","referral":""},{"application_id":"a5b02472-e7f1-41fe-97ea-300b79d0aabb","company":"Strategic Networks, Inc","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:58:22.498164+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"Alabang, Muntinlupa, Metro Manila","referral":""},{"application_id":"6cd96d6c-e178-4ce9-909e-cb7f569dace1","company":"Strait Solutions","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:57:46.654627+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"Rosario, Batangas, Philippines","referral":""}]

    return (
        <section className="flex flex-col lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5">
            <header className="flex flex-row justify-between mb-4">
                {/* ${robotoCondensed} */}
                <h2 className={`font-semibold `}> Recent acitivity </h2>
                <ButtonIcon labelOptions={{label: "View all"}} buttonOptions={{href: "/applications", className: "text-blue", arialLabel: "view all"}}/>
                
            </header>
            <Suspense fallback={<SimpleSkeletonLoader/>}>
            <div>
                {recentApplications.length > 0 ? (
                    recentApplications.map((item, index) => (
                        <div key={index}>
                            <StatusContent status={item.status} company={item.company} position={item.position} applicationId={item.application_id}/>
                            {index < recentApplications.length - 1  ? <div className="h-[1px] w-full bg-slate-200"></div> : ""}
                        </div>
                        
                    ))
                ) : (
                    <div className="flex flex-col justify-center items-center h-full gap-y-2 p-6">
                        <IconComponent icon={"/paper-plane.svg"} size={35}/>
                        <h2 className="text-xl font-semibold"> Your job search starts here </h2>
                        <p className="text-gray text-md text-center p-3 md:px-13 lg:px-26"> Add your first application and Traba will keep everything organized — from first apply to final offer. </p>
                        <ButtonIcon 
                            buttonOptions={{
                                href: "/add-application", 
                                className: "px-4 py-2 text-white text-xs font-semibold rounded-lg bg-gradient-blue",
                                arialLabel: "add application"
                            }} 
                            iconOptions={{icon: Plus, size: 20}} 
                            labelOptions={{label: "Add your first application"}}
                        />
                    </div>
                )}
            </div>
            </Suspense>
        </section>
    )
}

function PipelineSection({allTime}) {

    return (
        <section className="flex flex-col lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5">
            <header className="flex flex-row justify-between mb-5">
                <h2 className="font-semibold"> Pipeline </h2>
                <ButtonIcon labelOptions={{label: "Open board", className: "text-blue"}}  buttonOptions={{href: "/applications", arialLabel: "open board"}}/>
            </header>
            <div className="flex flex-col gap-y-5">
                <PipelineBar name="Applied" value={allTime.applied} status={"applied"}/>
                <PipelineBar name="Interview" value={allTime.interview} status={"interview"}/>
                <PipelineBar name="Offers" value={allTime.offer} status={"offer"}/>
                <PipelineBar name="Rejected" value={allTime.rejected} status={"rejected"}/>
            </div>
        </section>
    )
}

// ========== Page Components ==========

function PipelineBar({name, value, status}) {
    return (
        <div className="flex flex-row justify-between items-center px-5 py-3 bg-slate-100 rounded-xl">
            <div className="flex flex-row items-center gap-x-2">
                <StatusIndicatorComponent status={status}/>
                <h3 className="text-md "> {name} </h3>
            </div>
            <span className="font-semibold"> {value} </span>
        </div>
    )
}

function StatusContent({ status, company, position, applicationId }) {
    return (
        <ButtonIcon buttonOptions={{href: `/applications/${applicationId}`, className: "flex flex-row justify-start items-center p-3 gap-x-4 rounded-md", arialLabel: `application - ${company} - ${position}`}}>
            <StatusIndicatorComponent status={status}/>
            <div className="flex flex-col">
                {status === 'applied' && <h3 className="text-md text-semibold"> Applied — {company}</h3>}
                {status === 'interview' && <h3 className="text-md text-semibold"> Interview schedueled — {company}</h3>}
                {status === 'offer' && <h3 className="text-md text-semibold"> Offer received — {company}</h3>}
                {status === 'rejected' && <h3 className="text-md text-semibold"> Rejected — {company}</h3>}
                <p className="text-gray text-xs"> {position} </p>
            </div>
        </ButtonIcon>
    )
}

function SimpleSkeletonLoader(){
    return (
        <div className="animate-pulse flex flex-col gap-y-3 w-full">
            <div className="h-15 bg-gray-200 rounded w-full"></div>
            <div className="h-15 bg-gray-200 rounded w-full"></div>
            <div className="h-15 bg-gray-200 rounded w-full"></div>
        </div>
    )
}