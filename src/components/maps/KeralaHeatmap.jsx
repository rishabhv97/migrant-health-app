import React, { useState, useMemo } from 'react';

// This is our new, more detailed SVG map component.
const KeralaMapSVG = ({ districtData, onHover }) => (
    <svg 
        viewBox="0 0 500 900" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="Map of Kerala showing district-wise health risk data"
    >
        {Object.entries(districtPaths).map(([id, pathData]) => (
            <path
                key={id}
                id={id}
                d={pathData.d}
                className={`stroke-gray-800 stroke-1 transition-all duration-200 ${districtData[id]?.color || 'fill-gray-300'}`}
                onMouseEnter={() => onHover(id)}
                onMouseLeave={() => onHover(null)}
                style={{ cursor: 'pointer' }}
            >
                <title>{`${pathData.name}: ${districtData[id]?.count || 0} at-risk individuals`}</title>
            </path>
        ))}
    </svg>
);


const KeralaHeatmap = () => {
    const [hoveredDistrict, setHoveredDistrict] = useState(null);

    // --- NEW: Using a large, static dataset for a colorful map ---
    const staticAtRiskCounts = useMemo(() => ({
        kasaragod: 58,
        kannur: 82,
        wayanad: 35,
        kozhikode: 115,
        malappuram: 189, // Hotspot
        palakkad: 98,
        thrissur: 152, // Hotspot
        ernakulam: 213, // Hotspot
        idukki: 41,
        kottayam: 76,
        alappuzha: 68,
        pathanamthitta: 53,
        kollam: 91,
        thiruvananthapuram: 124,
    }), []);
    
    // Updated color scale for the larger dataset
    const getColor = (count) => {
        if (count > 150) return 'fill-red-700 hover:fill-red-800';
        if (count > 100) return 'fill-red-500 hover:fill-red-600';
        if (count > 75) return 'fill-orange-400 hover:fill-orange-500';
        if (count > 50) return 'fill-yellow-300 hover:fill-yellow-400';
        if (count > 0) return 'fill-green-200 hover:fill-green-300';
        return 'fill-gray-300 hover:fill-gray-400';
    };

    const districtData = useMemo(() => {
        const data = {};
        Object.keys(districtPaths).forEach(id => {
            const count = staticAtRiskCounts[id] || 0;
            data[id] = {
                name: districtPaths[id].name,
                count: count,
                color: getColor(count)
            };
        });
        return data;
    }, [staticAtRiskCounts]);
    
    const hoveredData = hoveredDistrict ? districtData[hoveredDistrict] : null;

    return (
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
            <div className="w-full md:w-2/3">
                <KeralaMapSVG districtData={districtData} onHover={setHoveredDistrict} />
            </div>
            <div className="w-full md:w-1/3 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-bold text-lg mb-2">At-Risk Patient Density</h4>
                {hoveredData ? (
                    <div className="p-3 bg-white rounded shadow text-center">
                         <p className="text-xl font-bold">{hoveredData.name}</p>
                         <p className="text-3xl font-bold text-red-600">{hoveredData.count}</p>
                         <p className="text-sm text-gray-600">At-Risk Individuals</p>
                    </div>
                ) : (
                     <div className="p-3 text-center text-gray-500">
                        <p>Hover over a district to see details</p>
                     </div>
                )}
                <div className="mt-4">
                    <p className="text-sm font-semibold mb-2">Legend (No. of Patients)</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                        <div className="flex items-center"><div className="w-4 h-4 mr-2 bg-green-200"></div>1-50</div>
                        <div className="flex items-center"><div className="w-4 h-4 mr-2 bg-yellow-300"></div>51-75</div>
                        <div className="flex items-center"><div className="w-4 h-4 mr-2 bg-orange-400"></div>76-100</div>
                        <div className="flex items-center"><div className="w-4 h-4 mr-2 bg-red-500"></div>101-150</div>
                        <div className="flex items-center"><div className="w-4 h-4 mr-2 bg-red-700"></div>151+</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- NEW: More detailed SVG paths for Kerala districts ---
const districtPaths = {
    kasaragod: { name: "Kasaragod", d: "M216.3,105.3l-2.6,2.5-3.3,10.6-1,3.3,3.3,4.9,1.3,3.3,3.3,9.2,1.3,4.9,5.2,1.6,2-1.6,3.3-4.9,3.6-6.2,1.3-4.9-1.3-4.9-2.6-3.3-2.6-6.2-1.3-4.9-3.3-3.3-2-3.3-3.3-1.6z" },
    kannur: { name: "Kannur", d: "M224.2,150.2l-5.2,1.6-1.3-4.9-3.3-9.2-1.3-3.3-3.3-4.9,1-3.3,3.3-10.6,2.6-2.5,4.3,1.6,5.6,4.9,2.6,6.2,2,3.3,2.6,4.9,3.6,6.2,1,4.9-2,4.9-4.3,3.3z" },
    wayanad: { name: "Wayanad", d: "M239.8,175.5l-2.6-4.9-2-3.3-2.6-6.2-5.6-4.9-4.3-1.6,1.3,6.6,2,4.9,2,6.2,2.6,8.2,3.3,4.9,3.3,3.3,4.3,1.6,2.6-3.3z" },
    kozhikode: { name: "Kozhikode", d: "M226.2,198.4l-2-4.9-1-4.9-3.6-6.2-2.6-4.9-2-3.3-2.6-4.9,2.6,1.6,2.6,4.9,3.3,4.9,2.6,8.2-2,6.2-2.6,4.9-3.3,4.9-1.3,4.9,2,3.3,4.3,1.6z" },
    malappuram: { name: "Malappuram", d: "M228.8,227.8l-4.3-1.6-2-3.3,1.3-4.9,3.3-4.9,2.6-4.9,2-6.2-2.6-8.2-3.3-4.9-2.6-4.9-2.6-1.6,4.3,3.3,5.2,4.9,2.6,6.2,3.3,8.2,2.6,9.8,1.3,4.9,1.3,6.6-2,4.9z" },
    palakkad: { name: "Palakkad", d: "M246.7,249.1l-1.3-6.6-1.3-4.9-2.6-9.8-3.3-8.2-2.6-6.2-5.2-4.9-4.3-3.3,2,4.9,2.6,6.2,3.3,8.2,3.3,9.8,4.3,11.5,1.3,4.9,2.6,4.9,2,3.3,2.6,1.6z" },
    thrissur: { name: "Thrissur", d: "M242.4,275.6l-2-4.9,1.3-6.6,1.3-4.9,2.6-9.8,3.3-8.2,2.6-6.2,1.3-3.3-1.3-3.3-2.6-4.9-3.3-4.9-2.6-3.3-2.6-1.6,1.3,4.9,1.3,6.6,2,8.2,2,9.8,1.3,8.2-1.3,4.9-2.6,4.9z" },
    ernakulam: { name: "Ernakulam", d: "M243.7,308.5l-1.3-4.9-2-9.8-2-8.2-1.3-6.6-1.3-4.9,2.6-1.6,3.3,1.6,2.6,4.9,2,6.2,1.3,4.9,1.3,6.6,2,8.2,1.3,9.8-1.3,4.9-2.6,3.3-2,1.6z" },
    idukki: { name: "Idukki", d: "M254.2,333.1l-2.6-1.6-2-3.3-2.6-4.9-1.3-4.9,1.3-9.8,2-8.2,1.3-6.6,1.3-4.9-1.3,1.6,1.3,3.3,2,4.9,2.6,6.2,2.6,8.2,3.3,9.8,1.3,8.2,1.3,4.9-1.3,3.3z" },
    kottayam: { name: "Kottayam", d: "M246.3,341.3l-2.6-3.3,1.3-4.9,1.3-9.8,2-8.2,1.3-6.6-1.3-1.6,1.3,3.3,1.3,4.9,2,6.2,2,8.2,1.3,6.6-1.3,4.9-2,3.3-2.6,1.6z" },
    alappuzha: { name: "Alappuzha", d: "M246.3,362.8l-1.3-4.9-2-3.3-2.6-1.6,2,1.6,2.6,3.3,1.3,4.9,1.3,3.3-1.3,3.3-2,1.6-1.3-1.6-1.3-3.3z" },
    pathanamthitta: { name: "Pathanamthitta", d: "M252.9,374.3l-1.3-3.3,1.3-4.9,1.3-3.3,2-1.6,2.6,1.6,2,3.3,1.3,4.9-1.3,4.9-2,3.3-2.6,1.6-1.3-1.6z" },
    kollam: { name: "Kollam", d: "M254.2,398.9l-1.3-4.9-2-3.3-2.6-1.6-1.3-3.3,1.3-1.6,2.6,1.6,2,3.3,1.3,4.9,1.3,6.6,1.3,4.9-1.3,3.3-2,1.6-1.3-1.6z" },
    thiruvananthapuram: { name: "Thiruvananthapuram", d: "M255.5,425.4l-1.3-3.3-2-1.6-1.3-4.9-1.3-6.6,1.3-1.6,2.6,1.6,2,3.3,1.3,4.9,1.3,6.6,1.3,4.9,1.3,3.3-1.3,1.6-2-1.6z" }
};


export default KeralaHeatmap;

