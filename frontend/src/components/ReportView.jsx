import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const ReportView = ({ data }) => {
    if (!data) return null;

    const { schedule, total_investment, total_revenue, total_profit, roi } = data;

    return (
        <div className="bg-white shadow-lg rounded-lg p-6 mt-8 animate-fade-in-up">
            <h2 className="text-3xl font-bold text-primary mb-6 border-b pb-2">5-Year Strategic Crop Plan</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-light p-4 rounded-lg border-l-4 border-accent">
                    <p className="text-sm text-gray-600">Initial Investment</p>
                    <p className="text-2xl font-bold text-gray-800">৳ {total_investment.toLocaleString()}</p>
                </div>
                <div className="bg-light p-4 rounded-lg border-l-4 border-blue-500">
                    <p className="text-sm text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-800">৳ {total_revenue.toLocaleString()}</p>
                </div>
                <div className="bg-light p-4 rounded-lg border-l-4 border-green-500">
                    <p className="text-sm text-gray-600">Total Profit</p>
                    <p className="text-2xl font-bold text-green-600">৳ {total_profit.toLocaleString()}</p>
                </div>
                <div className="bg-light p-4 rounded-lg border-l-4 border-purple-500">
                    <p className="text-sm text-gray-600">ROI</p>
                    <p className="text-2xl font-bold text-purple-600">{roi.toFixed(1)}%</p>
                </div>
            </div>

            <div className="mb-8 h-80">
                <h3 className="text-xl font-semibold mb-4 text-gray-700">Profit Projection (Yearly)</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={schedule}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="year" />
                        <YAxis />
                        <Tooltip formatter={(value) => `৳ ${value.toLocaleString()}`} />
                        <Legend />
                        <Bar dataKey="total_profit" fill="#2E7D32" name="Profit" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Year / Season
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Crop
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Cost
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Revenue
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Profit
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {schedule.map((year) => (
                            <React.Fragment key={year.year}>
                                {year.seasons.map((season, index) => (
                                    <tr key={`${year.year}-${season.season}`} className="hover:bg-gray-50 transition duration-200">
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <div className="flex items-center">
                                                <div className="ml-3">
                                                    <p className="text-gray-900 whitespace-no-wrap font-bold">
                                                        {year.year}
                                                    </p>
                                                    <p className="text-gray-600 whitespace-no-wrap text-xs">
                                                        {season.season}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">
                                                {season.crop ? season.crop.name : <span className="text-red-400">Fallow</span>}
                                            </p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">
                                                ৳ {season.cost.toLocaleString()}
                                            </p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <p className="text-gray-900 whitespace-no-wrap">
                                                ৳ {season.revenue.toLocaleString()}
                                            </p>
                                        </td>
                                        <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                            <span className={`relative inline-block px-3 py-1 font-semibold ${season.profit >= 0 ? 'text-green-900' : 'text-red-900'} leading-tight`}>
                                                <span aria-hidden className={`absolute inset-0 ${season.profit >= 0 ? 'bg-green-200' : 'bg-red-200'} opacity-50 rounded-full`}></span>
                                                <span className="relative">৳ {season.profit.toLocaleString()}</span>
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ReportView;
