
import { Plus } from "lucide-react";
import { StatusBadge, StatusIndicatorComponent } from "../components/ui/Status";
import { Calendar, Trash2 } from "lucide-react";
import IconComponent from "../components/ui/IconComponent";
import { ButtonIcon } from "../components/ui/ButtonComponent";
import AppSideBar from "../components/ui/AppSidebar";
// import Modal from "@/components/Modal";
// import { useModal } from "@/context/ModalContext";
import { formatDateDisplay } from "../lib/utils/formatDate";
// import { PopUpDeleteModal } from "@/components/PopUpDeleteModal";
import {toast} from "sonner"
// import MobileNavbar from "@/components/layout/MobileNavbar";

export default function ApplicationPage() {

    const applications = {"applied":[{"application_id":"bf909585-452f-4567-b22c-3444ebaa8914","company":"Calamba Medical Center","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T09:25:14.079541+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"Crossing, 26 Asian Highway, Calamba","referral":""},{"application_id":"2790f1f4-5f4f-4439-b32b-143a718d4ec6","company":"TheOrange.Design","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T07:25:24.180103+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"MARINIG, CABUYAO, LAGUNA","referral":""},{"application_id":"7b2d5825-b40c-4bb5-a9e5-9bf2f67cecef","company":"Exceed Digital Solutions","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:58:56.921103+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"55 Rizal Blvd, City of Santa Rosa, Laguna","referral":""},{"application_id":"a5b02472-e7f1-41fe-97ea-300b79d0aabb","company":"Strategic Networks, Inc","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:58:22.498164+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"Alabang, Muntinlupa, Metro Manila","referral":""},{"application_id":"6cd96d6c-e178-4ce9-909e-cb7f569dace1","company":"Strait Solutions","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:57:46.654627+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"Rosario, Batangas, Philippines","referral":""},{"application_id":"e288235c-3bcf-43e8-85ed-ee3f6e0c3da8","company":"Seven Layer Information Technology Solutions","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:56:54.115577+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"Paciano Rizal, Calamba","referral":""},{"application_id":"8fe6faaa-d150-4c32-8ba3-aa6543c24e02","company":"OPSOLUTION PH INC.","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:56:03.175058+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"Sta. Rosa-Tagaytay Road, Silang Cavite","referral":""},{"application_id":"d824312a-d1e7-4f49-93a8-157376f66e73","company":"Cornersteel Systems Corporation","position":"OJT","info":"","status":"applied","user_id":"86ff319e-c66b-4a28-9171-23cb49af27fd","date_added":"2026-12-02T05:55:07.843224+00:00","job_url":"","salary_range":"","employment_type":"Internship","date_applied":"2026-12-02T00:00:00+00:00","followup_date":null,"recruit_name":"","recruit_email":"","job_source":"LinkedIn","location":"San Isidro","referral":""}],"interview":[],"offer":[],"rejected":[]}

    return (
        <>
            {/* <Modal/> */}
            <div className="grid grid-cols-1 bg-slate-50 min-h-screen lg:grid-cols-6">
                {/* <MobileNavbar/> */}
                <AppSideBar/>
                <ApplicationSection applications={applications}/>
            </div>   
        </>
    )
}

function ApplicationSection({ applications }) {

    const total = applications.applied.length + applications.interview.length + applications.offer.length + applications.rejected.length;
    
    return  (
        <main className="flex flex-col px-3 py-12 gap-y-8 h-screen overflow-y-auto min-[400px]:px-10 min-[600px]:px-32 md:px-8 lg:col-span-5">

            <header className="flex flex-row justify-between items-center">
                <div className="flex flex-col gap-y-1">
                    {/* ${robotoCondensed} */}
                    <h1 className={`text-black text-2xl font-semibold  `}> Applications</h1> 
                    <h2 className="text-gray text-sm"> {`${total} total · ${applications.interview.length} interviews · ${applications.offer.length} offer`} </h2>
                </div>
                <ButtonIcon 
                    buttonOptions={{
                        href: "/add-application", 
                        className: "hidden px-4 py-2 text-white font-semibold rounded-lg bg-gradient-blue lg:block",
                        arialLabel: "add application"
                    }} 
                    iconOptions={{icon: Plus, size: 20}} 
                    labelOptions={{label: "Add application"}}
                />
            </header>

            <div className="grid grid-cols-1 md:gap-5 md:grid-cols-2 lg:grid-cols-4">
                <ApplicationPanel status={'applied'} applicationList={applications.applied}/>
                <ApplicationPanel status={'interview'} applicationList={applications.interview}/>
                <ApplicationPanel status={'offer'} applicationList={applications.offer}/>
                <ApplicationPanel status={'rejected'} applicationList={applications.rejected}/>
            </div>

        </main>
    )
}

// ========== Page Sections ==========

function ApplicationPanel({status, applicationList}) {
    return (
        <div className="flex flex-col justify-start items-center p-3 bg-slate-100 rounded-xl gap-y-4 h-fit">
            <div className="flex flex-row justfy-self-start items-center gap-x-2 w-full">
                <StatusIndicatorComponent status={status}/>
                <h3 className="text-xs font-semibold uppercase text-left"> {status} </h3>
                <span className="bg-slate-200 text-[12px] px-[10px] py-[1px] rounded-xl text-gray"> {applicationList.length}</span>
            </div>

            {(applicationList ?? []).map((application, index) => (
                <ApplicationBox application={application} key={index} />
            ))}
        </div>
    )
}

// ========== Page Components ==========

function ApplicationBox({application}) {

    // const { setOpen, setContent } = useModal()

    // async function deleteApplicationTrigger() { 
    //     const result = await deleteApplication(application.application_id) 
    //     if (!result.success) toast.error("Sorry something went wrong!")
    //     toast.success("Application deleted!")
    //     setOpen(false)
    // }
    
    // function  handleDeleteApplication() {
    //     setContent(<PopUpDeleteModal onClose={() => setOpen(false)} onConfirm={deleteApplicationTrigger} applicationName={`${application.company} - ${application.position}`}/>)
    //     setOpen(true)
    // }

    return (
        <a href={`/applications/${application.application_id}`} className="flex flex-col bg-white p-3 rounded-xl border border-slate-200 gap-y-4 w-full group transition hover:-translate-y-1">

            <div className="flex flex-row justify-between">
                <div className="flex flex-col">
                    <h3 className="text-[14px] font-semibold"> {application.company}</h3>
                    <p className="text-[14px] text-gray"> {application.position}</p>
                </div>
                <ButtonIcon 
                    buttonOptions={{
                        onClick: (e) => {
                            e.stopPropagation()        // stops click from reaching <a> 
                            e.preventDefault()         // prevents any default behavior
                            handleDeleteApplication() 
                        },
                        className: "opacity-0 bg-slate-100 border border-transparent text-gray rounded-lg cursor-pointer h-fit p-[5px] group-hover:opacity-100 hover:bg-red-50 hover:border-delete-border hover:text-red-600",
                        arialLabel: "delete application"
                    }}
                    iconOptions={{
                        size: 14,
                        icon: Trash2
                    }}                    
                />
            </div>

            <div className="flex flex-row justify-between items-center">
                <span className="flex flex-row gap-x-1  items-center text-gray text-[12px] ">
                    <IconComponent icon={Calendar} alt="calendar-icon" size={12}/>
                    <p> {formatDateDisplay(application.date_added)}</p>
                </span>
                <StatusBadge status={application.status}/>
            </div>

        </a>
    )
}
