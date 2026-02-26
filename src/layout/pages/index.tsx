import { Outlet } from "react-router-dom";
import React from "react";
import { useCommonStore } from "../../store";
import Sidebar from "../../components/sideBar";
import Topbar from "../../components/topBar";

const Layout = () => {
    const setCommonStates = useCommonStore((state) => state.setCommonStates);

    React.useEffect(() => {
        const handleResize = () => {
            setCommonStates("isOpen", window.innerWidth >= 1024);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="flex h-screen bg-background bento-bg overflow-hidden relative font-body selection:bg-primary-500/20">
            {/* Sidebar with high depth */}
            <div className="z-50 depth-2">
                <Sidebar />
            </div>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 overflow-hidden relative">
                <Topbar />

                <main className="flex-1 overflow-y-auto px-4 sm:px-10 py-8 scrollbar-none z-10 transition-all duration-500">
                    <div className="max-w-[1600px] mx-auto min-h-full">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
