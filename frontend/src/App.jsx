import React, { useState } from 'react';
import axios from 'axios';
import InputField from './components/InputField';
import ReportView from './components/ReportView';

function App() {
    const [investment, setInvestment] = useState('');
    const [landSize, setLandSize] = useState('');
    const [scheduleData, setScheduleData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!investment || !landSize) {
            setError("Please enter all fields.");
            return;
        }
        setError("");
        setLoading(true);
        setScheduleData(null); // Reset previous data

        try {
            const response = await axios.post('http://127.0.0.1:8000/schedule', {
                investment_amount: parseFloat(investment),
                land_size_bigha: parseFloat(landSize),
                start_date: new Date().toISOString().split('T')[0] // Today
            });
            setScheduleData(response.data);
        } catch (err) {
            console.error(err);
            setError("Failed to generate schedule. Please check backend connection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center">
            {/* Hero Section */}
            <div className="w-full bg-gradient-to-r from-primary to-green-700 text-white py-12 px-4 shadow-md mb-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
                        Panchagarh Smart Farming
                    </h1>
                    <p className="text-lg md:text-xl font-light text-green-100 opacity-90">
                        AI-driven crop planning for maximum yield and sustainability.
                    </p>
                </div>
            </div>

            <div className="w-full max-w-4xl px-4 pb-12">
                {/* Input Card */}
                <div className="bg-white rounded-xl shadow-md p-8 mb-8 transform transition hover:scale-[1.01] duration-300">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <span className="bg-green-100 text-green-600 p-2 rounded-lg">🌱</span>
                        Plan Your Season
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField
                            label="Investment Capability (BDT)"
                            value={investment}
                            onChange={(e) => setInvestment(e.target.value)}
                            placeholder="e.g. 50000"
                            type="number"
                        />
                        <InputField
                            label="Land Size (Bigha)"
                            value={landSize}
                            onChange={(e) => setLandSize(e.target.value)}
                            placeholder="e.g. 5"
                            type="number"
                        />
                    </div>

                    <div className="mt-6 text-right">
                        <button
                            onClick={handleGenerate}
                            disabled={loading}
                            className="bg-accent hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transform transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ml-auto"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Calculating...
                                </>
                            ) : 'Generate Schedule ✨'}
                        </button>
                    </div>
                    {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
                </div>

                {/* Results Section */}
                {scheduleData && <ReportView data={scheduleData} />}
            </div>

            <footer className="w-full text-center py-6 text-gray-500 text-sm mt-auto">
                &copy; {new Date().getFullYear()} AgriSmart Panchagarh. Built with Gemini.
            </footer>
        </div>
    );
}

export default App;
