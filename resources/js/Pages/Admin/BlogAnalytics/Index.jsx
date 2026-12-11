import React from "react";
import Header from "./Header";
import StatsCards from "./StatsCards";
import ViewsOverTimeChart from "./ViewsOverTimeChart";
import DeviceChart from "./DeviceChart";
import TopCountries from "./TopCountries";
import BrowserChart from "./BrowserChart";
import TopBlogs from "./TopBlogs";
import Footer from "./Footer";
import AdminLayout from "@/Layouts/AdminLayout";

export default function Index({
    totalViews = 0,
    uniqueVisitors = 0,
    loggedInUsers = 0,
    avgViewsPerDay = 0,
    viewsOverTime = [],
    viewsByDevice = [],
    viewsByBrowser = [],
    topCountries = [],
    topBlogs = [],
    IsModal,
}) {
    const content = (
        <div className="min-w-0 space-y-5 bg-background text-text transition-colors duration-200">
            <Header />
            <StatsCards
                totalViews={totalViews}
                uniqueVisitors={uniqueVisitors}
                loggedInUsers={loggedInUsers}
                avgViewsPerDay={avgViewsPerDay}
            />
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
                <div className="min-w-0 xl:col-span-2">
                    <ViewsOverTimeChart data={viewsOverTime} />
                </div>
                <DeviceChart data={viewsByDevice} />
            </div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
                <TopCountries data={topCountries} />
                <BrowserChart data={viewsByBrowser} />
                <TopBlogs data={topBlogs} />
            </div>
            <Footer />
        </div>
    );
    return IsModal ? (
        <div className="bg-background p-3 sm:p-4">{content}</div>
    ) : (
        <AdminLayout>{content}</AdminLayout>
    );
}
