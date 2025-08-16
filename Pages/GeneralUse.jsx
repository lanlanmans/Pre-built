import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Gaming.css'; // same CSS for consistency

const performanceData = {
  "Basic Home PC": { category: "General", web: 85, office: 70, entertainment: 60 },
  "Home Office PC": { category: "General", web: 95, office: 85, entertainment: 80 },
  "Premium General Use PC": { category: "General", web: 100, office: 95, entertainment: 90 },
};

const GeneralUse = () => {
  const [builds, setBuilds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [animatedValues, setAnimatedValues] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBuilds = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/builds/generaluse');
        if (!res.ok) throw new Error('Failed to fetch builds');
        const data = await res.json();
        setBuilds(data);

        setTimeout(() => {
          const newValues = {};
          data.forEach(build => {
            newValues[build.name] = performanceData[build.name] || { category: "", web: 0, office: 0, entertainment: 0 };
          });
          setAnimatedValues(newValues);
        }, 200);
      } catch (err) {
        console.error('Error fetching general use builds:', err);
        setError('Failed to load builds. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchBuilds();
  }, []);

  const renderList = (list) => {
    if (!Array.isArray(list)) return <li>Invalid data</li>;
    return list.map((item, idx) => <li key={idx}>{item}</li>);
  };

  const handleClick = () => {
    navigate('/customize');
  };

  const renderStat = (label, value, category) => (
    <>
      <div className="stat-row">
        <span>{label}</span>
        <span>{value || 0}%</span>
      </div>
      <div className="progress-container">
        <div className={`progress-bar ${category?.toLowerCase()}`} style={{ width: `${value || 0}%` }}></div>
      </div>
    </>
  );

  const renderPerformanceBars = (perf) => {
    if (perf.category === "General") {
      return (
        <>
          {renderStat("Web Browsing", perf.web, perf.category)}
          {renderStat("Office Work", perf.office, perf.category)}
          {renderStat("Entertainment", perf.entertainment, perf.category)}
        </>
      );
    }
    return <p>No performance data available</p>;
  };

  return (
    <div className="container">
      {loading && <p>Loading builds...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <div className="grid">
          {builds.map((build) => {
            const perf = animatedValues[build.name] || { category: "" };
            return (
              <div className="build-card" key={build.id}>
                <h2>{build.name}</h2>
                <p><strong>{build.description}</strong></p>
                <p><span className="price">₱{build.price.toLocaleString()}</span></p>

                <h4>Performance</h4>
                {renderPerformanceBars(perf)}

                <h4>Specifications</h4>
                <ul>{renderList(build.specs)}</ul>

                <h4>Recommended Peripherals</h4>
                <ul>{renderList(build.peripherals)}</ul>

                <button className="Customization" onClick={handleClick}>
                  Customize
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GeneralUse;
