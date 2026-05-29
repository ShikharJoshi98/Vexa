import { FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { LuArrowRight, LuCalendar, LuClock3, LuFacebook, LuImage, LuInstagram, LuLinkedin, LuTwitter } from "react-icons/lu"

function Scheduler() {
    return (
        <main className="grid grid-cols-1 lg:grid-cols-2 gap-5 p-10">
            <div className="bg-white rounded-lg shadow shadow-blue-500/15 p-5">
                <h1 className="text-neutral-700 text-lg font-medium">Compose Post</h1>
                <h2 className="text-neutral-600 text-sm mt-6">PLATFORMS</h2>
                <div className="flex items-center flex-wrap gap-4 mt-4">
                    {[FaXTwitter, LuLinkedin, LuFacebook, LuInstagram].map((platform, index) => {
                        const Icon = platform;
                        return (
                            <div key={index} className="bg-slate-100 text-slate-500 cursor-pointer hover:bg-slate-200 border border-slate-500 p-3 rounded-md">
                                <Icon />
                            </div>
                        )
                    })}
                </div>
                <h2 className="text-neutral-600 text-sm mt-6">CONTENT</h2>
                <textarea name="" id="" placeholder="What do you want to share today?" className="bg-slate-100 rounded-lg border border-slate-500 w-full p-4 outline-none mt-4 text-sm"></textarea>
                <p className="mt-2 place-self-end text-sm font-semibold text-slate-400">0/280</p>
                <div>
                    <p className="text-sm mt-6 text-slate-500">MEDIA (OPTIONAL)</p>
                    <label className="mt-4 flex h-40 cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-blue-300 bg-slate-50 transition hover:bg-slate-100">
                        <input type="file" className="hidden" />
                        <div className="flex flex-col items-center gap-3">
                            <LuImage className="size-5 text-slate-400" />
                            <p className="text-slate-500">
                                Click to upload image or video
                            </p>
                        </div>
                    </label>
                </div>
                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                        <p className="mb-2 text-sm text-slate-500">
                            DATE
                        </p>
                        <div className="relative flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                            <LuCalendar className="pointer-events-none absolute left-4 size-5 text-slate-400" />
                            <input
                                type="date"
                                className="w-full bg-transparent pl-8 text-sm text-slate-700 outline-none" />
                        </div>
                    </div>
                    <div>
                        <p className="mb-2 text-sm text-slate-500">TIME</p>
                        <div className="relative flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
                            <LuClock3 className="pointer-events-none absolute left-4 size-5 text-slate-400" />
                            <input
                                type="time"
                                className="w-full bg-transparent pl-8 text-sm text-slate-700 outline-none" />
                        </div>
                    </div>
                </div>
                <button className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-500 py-3 font-semibold text-white transition hover:bg-blue-600">
                    Schedule Post
                    <LuArrowRight className="size-6" />
                </button>
            </div>
            <div className="flex flex-col gap-4">
                <div className="bg-white h-fit rounded-2xl">
                    <div className="flex items-center justify-between rounded-t-2xl bg-linear-to-r from-blue-500 to-blue-400 border-b border-slate-100 font-semibold text-white px-6 py-4">
                        <h2 className="text-sm">Upcoming</h2>
                        <span className="text-sm">7</span>
                    </div>
                    <div className="max-h-56 overflow-y-auto">
                        <div className="divide-y border-b border-gray-200 hover:bg-slate-50/50 transition-all duration-300 bg-white">
                            <div>
                                <div className="flex items-center justify-between p-5">
                                    <FaFacebook className="text-slate-400 size-4" />
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
                                        <p className="p-1 rounded-md bg-slate-100 text-neutral-700 font-medium">Image</p>
                                        <p>5/19/2026</p>
                                        <p>7:39 PM</p>
                                    </div>
                                </div>
                                <p className="truncate text-xs text-slate-500 pb-3 px-5">Exciting Opportunity: Data Analyst! Are you a highly analytical professional passionate about transforming complex data into strategic insights? We're looking for a talented and experienced Data Analyst to join our innovative team and drive data-driven decisions. In this role, you will leverage your expertise in SQL, Python/R, and cutting-edge data visualization tools to uncover key trends, build insightful reports, and inform critical business strategies. If you're a problem-solver who thrives on making a tangible impact, we encourage you to apply! Discover more and submit your application today. [Link to careers page/Apply Here] #DataAnalyst #Hiring #JobOpportunity #Career #DataScience #Analytics #BusinessIntelligence #TechJobs #NowHiring
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-white h-fit rounded-2xl">
                    <div className="flex items-center justify-between rounded-t-2xl bg-linear-to-r from-blue-500 to-blue-400 border-b border-slate-100 font-semibold text-white px-6 py-4">
                        <h2 className="text-sm">Published</h2>
                        <span className="text-sm">8</span>
                    </div>
                    <div className="max-h-56 overflow-y-auto">
                        <div className="divide-y border-b border-gray-200 hover:bg-slate-50/50 transition-all duration-300 bg-white">
                            <div>
                                <div className="flex items-center justify-between p-5">
                                    <FaLinkedin className="text-slate-400 size-4" />
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
                                        <p>5/19/2026</p>
                                        <p>7:39 PM</p>
                                        <p className="p-1 rounded-md bg-green-500/15 text-green-500 font-medium">Published</p>
                                    </div>
                                </div>
                                <p className="truncate text-xs text-slate-500 pb-3 px-5">Exciting Opportunity: Data Analyst! Are you a highly analytical professional passionate about transforming complex data into strategic insights? We're looking for a talented and experienced Data Analyst to join our innovative team and drive data-driven decisions. In this role, you will leverage your expertise in SQL, Python/R, and cutting-edge data visualization tools to uncover key trends, build insightful reports, and inform critical business strategies. If you're a problem-solver who thrives on making a tangible impact, we encourage you to apply! Discover more and submit your application today. [Link to careers page/Apply Here] #DataAnalyst #Hiring #JobOpportunity #Career #DataScience #Analytics #BusinessIntelligence #TechJobs #NowHiring
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main >
    )
}

export default Scheduler