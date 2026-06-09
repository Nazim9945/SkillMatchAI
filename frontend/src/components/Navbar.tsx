import { Button } from "./ui/button"


const Navbar=()=>{



    return <div className="fixed h-10 w-full flex items-center justify-between py-8 px-3">
            <div className="font-semibold text-2xl ">Heading main</div>
            <div className="flex items-center justify-center gap-x-4">
                <div>ResumeAnalyser</div>
                <div>BuildResume</div>
                <div>Find Job</div>
                <div>Interview prep</div>
            </div>
            <div>
               <Button variant={"default"}
                className="cursor-pointer">Get Started</Button>
            </div>
    </div>
}
export default Navbar