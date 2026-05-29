import { FaArrowTrendUp } from "react-icons/fa6"
import { statCards } from "../constants/Dashboard"
import { IoPaperPlaneOutline } from "react-icons/io5"

function Dashboard() {
    return (
        <main className="p-10">
            <div className="space-y-1">
                <h1 className="font-semibold text-2xl">Welcome back!</h1>
                <p className="text-gray-500 text-sm">Here's what is happening with your social accounts today</p>
            </div>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {statCards.map((stat, index) => (
                    <div key={index} className="rounded-2xl flex flex-col justify-between h-36 border-blue-400 bg-white py-5 px-4 shadow-sm shadow-blue-500/15">
                        <div className="flex items-start justify-between">
                            <div>
                                <h2 className="text-4xl font-semibold text-slate-900">{stat.value}</h2>

                            </div>
                            <div className="flex items-center gap-1 text-blue-500 text-sm font-medium">
                                <FaArrowTrendUp />
                                <span>{stat.rightText}</span>
                            </div>

                        </div>
                        <p className="mt-4 text-sm text-slate-500">
                            {stat.title}
                        </p>
                    </div>
                ))}
            </div>
            <div className="w-full overflow-x-auto mt-10 rounded-2xl border border-slate-200 shadow-blue-500/15 shadow-sm">
                <div className="w-2xl md:w-full">
                    <div className="flex items-center justify-between rounded-t-2xl bg-linear-to-r from-blue-500 to-blue-400 border-b border-slate-100 font-semibold text-white px-6 py-4">
                        <h2 className="text-lg">
                            Recent Activity
                        </h2>
                        <span className="text-sm">
                            7 events
                        </span>
                    </div>
                    <div className="divide-y hover:bg-slate-50/50 transition-all duration-300 bg-white">
                        <div className="flex items-center justify-between px-6 py-5">
                            <div className="flex items-center gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-200">
                                    <IoPaperPlaneOutline className="size-5" />
                                </div>
                                <div>

                                    <p className="text-slate-700">
                                        Published post to instagram
                                    </p>
                                </div>
                            </div>
                            <p className="text-sm bg-zinc-200 py-2 px-4 rounded-full font-medium w-fit text-slate-800">
                                Published
                            </p>
                            <div className="text-sm space-y-1 text-slate-400">
                                <p>5/19/2026,</p>
                                <p>4:49:06 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default Dashboard