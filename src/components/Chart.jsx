"use client";
import React from "react";
import Chart from "react-apexcharts";

export default function BarChart({ setShowBar }) {
    const students = [
        { name: "Ali", score: 95, attendance: 98, onTime: 100 },
        { name: "Dilnoza", score: 90, attendance: 97, onTime: 58 },
        { name: "Jasur", score: 85, attendance: 93, onTime: 75 },
        { name: "Madina", score: 78, attendance: 89, onTime: 80 },
        { name: "Bekzod", score: 70, attendance: 80, onTime: 85 },
        { name: "Gulbahor", score: 65, attendance: 75, onTime: 82 },
        { name: "Ahmad Ali", score: 65, attendance: 79, onTime: 50 },
        { name: "Gulbahor", score: 99, attendance: 75, onTime: 90 },
        { name: "Gulbahor", score: 98, attendance: 65, onTime: 100 },
    ];

    const series = [
        { name: "Score", data: students.map((s) => s.score) },
        { name: "Attendance", data: students.map((s) => s.attendance) },
        { name: "On Time", data: students.map((s) => s.onTime) },
    ];

    const options = {
        chart: {
            type: "bar",
            height: 450,
            stacked: true,
            toolbar: { show: false },
            animations: { enabled: true, speed: 1200, easing: "easeinout" },
            background: 'transparent',
            foreColor: '#e5e5e5'
        },
        plotOptions: {
            bar: {
                borderRadius: 12,
                columnWidth: "45%",
                horizontal: false,
                dataLabels: { position: "top" },
            },
        },
        colors: ["#3B82F6", "#10B981", "#F59E0B"], // Better color scheme
        fill: {
            opacity: 1,
            gradient: {
                shade: 'dark',
                type: "vertical",
                shadeIntensity: 0.3,
                opacityFrom: 0.9,
                opacityTo: 0.8,
            }
        },
        states: {
            hover: {
                filter: {
                    type: "lighten",
                    value: 0.2,
                },
            },
        },
        dataLabels: {
            enabled: true,
            formatter: (val) => `${val}%`,
            offsetY: -15,
            style: {
                colors: ["#ffffff"],
                fontWeight: "700",
                fontSize: "13px",
                textShadow: "0 0 5px rgba(0,0,0,0.5)",
            },
            background: {
                enabled: true,
                foreColor: '#000',
                padding: 4,
                borderRadius: 4,
                borderWidth: 0,
                opacity: 0.8,
            }
        },
        xaxis: {
            categories: students.map((s) => s.name),
            labels: {
                style: { 
                    colors: "#e5e5e5", 
                    fontWeight: 600, 
                    fontSize: "14px",
                    fontFamily: 'inherit'
                },
                rotate: -45,
            },
            axisTicks: {
                show: true,
                color: '#4B5563'
            },
            axisBorder: {
                show: true,
                color: '#4B5563'
            },
        },
        yaxis: {
            show: true,
            max: 100,
            labels: { 
                style: { 
                    colors: "#cbd5e1", 
                    fontWeight: 500 
                },
                formatter: (value) => `${value}%`
            },
        },
        grid: { 
            borderColor: "#374151",
            strokeDashArray: 4,
            xaxis: {
                lines: {
                    show: false
                }
            },
            yaxis: {
                lines: {
                    show: true
                }
            }
        }, 
        tooltip: {
            theme: "dark",
            shared: true,
            intersect: false,
            style: {
                fontSize: '12px',
                fontFamily: 'inherit'
            },
            y: {
                formatter: (value) => `${value}%`,
                title: {
                    formatter: (seriesName) => seriesName + ':'
                }
            }
        },
        legend: { 
            position: "top", 
            horizontalAlign: "center",
            labels: { 
                colors: "#e5e5e5",
                useSeriesColors: false
            },
            markers: {
                width: 12,
                height: 12,
                strokeWidth: 0,
                radius: 6
            },
        },
        responsive: [{
            breakpoint: 768,
            options: {
                plotOptions: {
                    bar: {
                        columnWidth: '70%'
                    }
                },
                dataLabels: {
                    enabled: false
                }
            }
        }]
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center fixed top-0 left-0 z-50 w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-4 md:p-6 lg:p-8">
            {/* Close Button */}
            <button 
                onClick={() => setShowBar(false)} 
                className="fixed top-6 right-6 z-50 p-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-full transition-all duration-200 hover:scale-110 shadow-lg"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <div className="w-full max-w-6xl bg-gray-800/90 backdrop-blur-xl border border-white/10 rounded-2xl lg:rounded-3xl p-4 md:p-6 lg:p-8 shadow-2xl">
                
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="p-3 bg-blue-500/20 rounded-2xl">
                            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                            AI Student Analytics Dashboard
                        </h2>
                    </div>
                    <p className="text-gray-400 text-lg">
                        Comprehensive performance overview across multiple metrics
                    </p>
                </div>

                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <span className="text-gray-300 font-medium">Average Score</span>
                        </div>
                        <div className="text-2xl font-bold">
                            {Math.round(students.reduce((acc, s) => acc + s.score, 0) / students.length)}%
                        </div>
                    </div>
                    <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <span className="text-gray-300 font-medium">Average Attendance</span>
                        </div>
                        <div className="text-2xl font-bold">
                            {Math.round(students.reduce((acc, s) => acc + s.attendance, 0) / students.length)}%
                        </div>
                    </div>
                    <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                            <span className="text-gray-300 font-medium">Average On Time</span>
                        </div>
                        <div className="text-2xl font-bold">
                            {Math.round(students.reduce((acc, s) => acc + s.onTime, 0) / students.length)}%
                        </div>
                    </div>
                </div>

                {/* Chart Container */}
                <div className="bg-gray-700/30 rounded-xl lg:rounded-2xl p-3 md:p-4 lg:p-6 border border-white/5 backdrop-blur-sm transition-all duration-300 hover:border-white/10">
                    <Chart 
                        options={options} 
                        series={series} 
                        type="bar" 
                        height={450} 
                    />
                </div>

                {/* Legend Info */}
                <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-blue-500 rounded"></div>
                        <span>Score</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded"></div>
                        <span>Attendance</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-amber-500 rounded"></div>
                        <span>On Time</span>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-6 text-center">
                    <p className="text-gray-500 text-sm">
                        Showing data for {students.length} students • Hover over bars for detailed metrics
                    </p>
                </div>
            </div>
        </div>
    );
}