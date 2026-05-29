import { useState } from "react"
import { LuInstagram, LuPlus, LuUnplug } from "react-icons/lu"
import ConnectPlatformModal from "../components/ConnectPlatformModal";
import { platforms } from "../constants/Dashboard";
import { FaCircleCheck } from "react-icons/fa6";

function Accounts() {
    const [isPlatformModal, setPlatformModal] = useState(false);
    const connected = platforms.filter((platform) => platform.status === 'connected');
    return (
        <main className="p-10">
            <div className="flex flex-col sm:flex-row gap-10 sm:items-center sm:justify-between">
                <div className="space-y-1">
                    <h1 className="font-semibold text-2xl">Connected Accounts</h1>
                    <p className="text-gray-500 text-sm">0 of 4 platforms connected</p>
                </div>
                <button onClick={() => setPlatformModal(true)} className="bg-blue-500 cursor-pointer hover:bg-blue-600 shadow text-white justify-center rounded-full py-2 px-4 font-medium flex items-center gap-4">
                    <LuPlus />
                    Connect Account
                </button>
            </div>
            {
                connected.length === 0 ?
                    (
                        <div className="flex items-center justify-center mt-10">
                            <div className="w-full border-2 border-dashed border-gray-200 rounded-2xl p-16 flex flex-col items-center justify-center text-center bg-white">
                                <div
                                    className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 mb-5 shadow-sm border border-gray-50"
                                >
                                    <LuPlus size={24} />
                                </div>
                                <h3 className="text-lg font-medium text-slate-700 mb-2">
                                    No accounts connected
                                </h3>
                                <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                                    Connect your first social platform to start scheduling and automating your content.
                                </p>
                            </div>
                        </div>
                    )
                    :
                    (
                        <div className="mt-10 grid lg:grid-cols-2 gap-5">

                            {connected.map((connectedPlatform, index) => (
                                <div key={index} className="bg-white border border-gray-200/80 rounded-[20px] p-4 flex items-center justify-between shadow-sm shadow-blue-500/15">

                                    <div className="flex items-center gap-4">
                                        <div className="sm:w-14 sm:h-14 w-8 h-8 bg-slate-50 rounded-md flex items-center justify-center">
                                            <connectedPlatform.icon className="size-4 sm:size-6 text-gray-500" />
                                        </div>
                                        <div className="flex flex-col gap-0.5">
                                            <h3 className="font-medium text-slate-800 tracking-tight leading-snug">
                                                greatstack
                                            </h3>
                                            <span className="text-sm text-slate-500 leading-snug">
                                                {connectedPlatform.name}
                                            </span>
                                        </div>

                                    </div>
                                    <div className="flex items-center gap-2 sm:gap-6 pr-0 sm:pr-2">
                                        <div className="flex items-center gap-1.5 text-green-600">
                                            <FaCircleCheck />
                                            <span className="text-sm hidden sm:block font-medium">
                                                Connected
                                            </span>
                                        </div>
                                        <button
                                            className="text-slate-300 cursor-pointer hover:text-blue-500 transition-colors"
                                            aria-label="Disconnect account"
                                        >
                                            <LuUnplug />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
            }
            {
                isPlatformModal && <ConnectPlatformModal onClose={() => setPlatformModal(false)} />
            }
        </main >
    )
}

export default Accounts