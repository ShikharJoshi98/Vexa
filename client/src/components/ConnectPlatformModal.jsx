import { LuCircleCheck, LuX } from "react-icons/lu"
import { platforms } from "../constants/Dashboard";
import { GoLinkExternal } from "react-icons/go";

function ConnectPlatformModal({ onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
            <div className="relative w-full max-w-md rounded-xl bg-white shadow-2xl border border-gray-200">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black transition">
                    <LuX size={18} />
                </button>
                <div className="p-6">
                    <h2 className="text-lg text-center font-medium text-slate-700">Choose a Platform</h2>
                    <div className="p-6 flex flex-col gap-4">
                        {platforms.map((platform, index) => {
                            const isConnected = platform.status === 'connected';

                            return (
                                <div
                                    key={index}
                                    className={`flex items-center justify-between p-4 rounded-xl border transition-colors ${isConnected
                                        ? 'bg-blue-500/15 border-blue-100/80 cursor-default'
                                        : 'bg-blue-50/50 border-slate-200 hover:bg-blue-50 cursor-pointer'
                                        }`}
                                >
                                    <div className="flex items-center gap-5">
                                        <div className={`${isConnected ? 'text-blue-600' : 'text-slate-500'}`}>
                                            <platform.icon />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className={`text-base font-medium mb-0.5 ${isConnected ? 'text-blue-700' : 'text-slate-500'}`}>
                                                {platform.name}
                                            </span>
                                            <span className={`text-sm ${isConnected ? 'text-slate-500' : 'text-slate-500'}`}>
                                                {platform.description}
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        {isConnected ? (
                                            <LuCircleCheck size={18} className="text-blue-500" />
                                        ) : (
                                            <GoLinkExternal size={18} />
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConnectPlatformModal