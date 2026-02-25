import { Outlet } from "react-router-dom";


export const Root = () => {

    return (
        <div className="flex h-screen bg-primaryLight dark:bg-primaryDark" dir="rtl">
            
            <div
                
            >

                <div className="flex-1 overflow-y-auto p-5 mt-16">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};