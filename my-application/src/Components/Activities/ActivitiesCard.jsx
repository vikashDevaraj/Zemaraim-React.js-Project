import React from 'react';
import { Link } from 'react-router-dom';

function ActivitiesCard({ activitiesID, activitiesImage, activitiesTitle, activitiesPrice, activitiesRating, activitiesDays }) {
    return (
        <div 
            style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                overflow: "hidden",
                background: "#fff",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                width: "300px",
                margin: "16px",
                transition: "transform 0.3s ease",
            }}
        >
            {/* Image */}
            <div style={{ width: "100%", height: "200px", overflow: "hidden" }}>
                <img 
                    src="/assets/img/bg/2.jpg"
                    alt={activitiesTitle} 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                />
            </div>

            {/* Content */}
            <div style={{ padding: "16px" }}>
                <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "8px" }}>
                    <Link to={`/activities-details/{activitiesID}`} style={{ textDecoration: "none", color: "#222" }}>
                        {activitiesTitle || 'Activity'}
                    </Link>
                </h3>

                {/* Rating */}
                <div style={{ fontSize: "14px", marginBottom: "8px", color: "#ff9800" }}>
                    ⭐⭐⭐⭐⭐ ({activitiesRating || "5.0"} Rating)
                </div>

                {/* Price */}
                <h4 style={{ fontSize: "18px", fontWeight: "bold", color: "#333", marginBottom: "10px" }}>
                    {activitiesPrice || "14,000"} <span style={{ fontSize: "14px", color: "#777" }}>/Person</span>
                </h4>

                {/* Bottom Row */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "14px", color: "#666" }}>
                        ⏰ {activitiesDays || "7 Days"}
                    </span>
                    <Link 
                        to={`/activities-details/{activitiesID}`} 
                        style={{
                            display: "inline-block",
                            padding: "8px 14px",
                            background: "#007bff",
                            color: "white",
                            borderRadius: "6px",
                            textDecoration: "none",
                            fontSize: "14px"
                        }}
                    >
                        Detail View
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ActivitiesCard;
