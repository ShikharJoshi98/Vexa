import { useState } from "react";
import { LuArrowRight } from "react-icons/lu"

function AiComposer() {
    const [enabled, setEnabled] = useState(true);
    const [type, setType] = useState("Professional");

    return (
        <main className="p-10">
            <h1 className="text-2xl text-neutral-700 font-medium p-10 text-center mt-6">What should we create today ?</h1>
            <div className="relative w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <textarea
                    placeholder="Share your idea... (e.g. A post about the launch of our new eco-friendly coffee beans)"
                    className="min-h-36 w-full resize-none bg-transparent text-slate-700 placeholder:text-slate-400 outline-none"
                />
                <div className="hidden absolute bottom-4 right-4 sm:flex items-center flex-wrap gap-4">
                    <div className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-2 w-fit">
                        <span className="text-sm font-medium text-slate-700">
                            AI Image
                        </span>
                        <button onClick={() => setEnabled(!enabled)} className={`relative h-6 w-11 rounded-full transition-all duration-300 ${enabled ? "bg-blue-500" : "bg-slate-300"}`}>
                            <div className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-300 ${enabled ? "left-6" : "left-1"}`}></div>
                        </button>
                    </div>
                    <button className="flex items-center gap-3 rounded-2xl bg-blue-500 px-4 py-2 font-semibold text-white transition hover:opacity-90">
                        Generate
                        <LuArrowRight className="size-4" />
                    </button>
                </div>
            </div>
            <div className="sm:hidden mt-10 flex items-center justify-center flex-wrap gap-4">
                <div className="flex items-center gap-3 rounded-xl border border-gray-500 shadow  bg-blue-50 px-4 py-2 w-fit">
                    <span className="text-sm font-medium text-slate-700">
                        AI Image
                    </span>
                    <button onClick={() => setEnabled(!enabled)} className={`relative h-6 w-11 rounded-full transition-all duration-300 ${enabled ? "bg-blue-500" : "bg-slate-300"}`}>
                        <div className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-300 ${enabled ? "left-6" : "left-1"}`}></div>
                    </button>
                </div>
                <button className="flex items-center gap-3 rounded-2xl bg-blue-500 px-4 py-2 font-semibold text-white transition hover:opacity-90">
                    Generate
                    <LuArrowRight className="size-4" />
                </button>
            </div>
            <div className="flex items-center flex-wrap justify-center gap-4 mt-10">
                {
                    ["Professional", "Creative", "Funny", "Minimalist", "Excited"].map((item, index) => (
                        <div key={index} onClick={() => setType(item)} className={`py-2 px-4 cursor-pointer rounded-full border border-gray-200 text-sm ${item === type ? "bg-blue-500 text-white" : "text-slate-500 hover:opacity-90 bg-white"}`}>
                            <p>{item}</p>
                        </div>
                    ))
                }
            </div>
            <div className="mt-10 space-y-10">
                <h2 className="text-neutral-700 font-medium text-xl">Recent Generations</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {
                        Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="w-full rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-blue-500/10">
                                <div className="flex items-center justify-between">
                                    <p className="text-xs font-medium text-slate-400">
                                        5/13/2026
                                    </p>
                                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                                        Professional
                                    </span>
                                </div>
                                <div className="mt-5">
                                    <p className="mt-3 text-sm line-clamp-3 leading-7 text-slate-500">
                                        Exciting Opportunity: Data Analyst! Are you a highly analytical professional passionate about transforming complex data into strategic insights? We're looking for a talented and experienced Data Analyst to join our innovative team and drive data-driven decisions. In this role, you will leverage your expertise in SQL, Python/R, and cutting-edge data visualization tools to uncover key trends, build insightful reports, and inform critical business strategies. If you're a problem-solver who thrives on making a tangible impact, we encourage you to apply! Discover more and submit your application today. [Link to careers page/Apply Here] #DataAnalyst #Hiring #JobOpportunity #Career #DataScience #Analytics #BusinessIntelligence #TechJobs #NowHiring
                                    </p>
                                </div>
                                <div className="mt-5 overflow-hidden rounded-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
                                        alt="Post Preview"
                                        className="h-50 w-full object-cover"
                                    />
                                </div>
                                <button className="mt-6 w-full rounded-2xl bg-blue-50 py-4 text-sm font-semibold text-blue-700 transition hover:bg-blue-500 hover:text-white">
                                    Schedule Post
                                </button>
                            </div>
                        ))
                    }
                </div>
            </div>
        </main>
    )
}

export default AiComposer