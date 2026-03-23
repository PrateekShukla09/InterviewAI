import React, { useState, useRef, useEffect } from 'react';
import { motion } from "framer-motion";
import "../style/home.scss";
import { useInterview } from '../hooks/useInterview.js';
import { useNavigate } from 'react-router';
import { fadeInUp, staggerContainer } from '../../../components/ui/animation';

const Home = () => {
    const { loading, generateReport, reports } = useInterview();
    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const resumeInputRef = useRef();
    const [charCount, setCharCount] = useState(0);
    const [fileName, setFileName] = useState(null);

    const navigate = useNavigate();

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFileName(file.name);
        }
    };

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current.files[0];
        const data = await generateReport({ jobDescription, selfDescription, resumeFile });
        navigate(`/interview/${data._id}`);
    };

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner" />
                <p>Generating your interview plan...</p>
            </div>
        );
    }

    return (
        <motion.div 
            className="home-page"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
        >
            <motion.header className="page-header" variants={fadeInUp}>
                <h1>Create Your Interview <span className="highlight">Strategy</span></h1>
                <p>AI-powered preparation tailored to your target role</p>
            </motion.header>

            <motion.div className="interview-grid" variants={fadeInUp}>
                <motion.div className="bento-card bento-card--primary" variants={fadeInUp}>
                    <div className="bento-card__header">
                        <span className="bento-card__icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="7" width="20" height="14" rx="2" />
                                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                            </svg>
                        </span>
                        <h2>Job Description</h2>
                        <span className="bento-badge">Required</span>
                    </div>
                    <textarea
                        onChange={(e) => {
                            setJobDescription(e.target.value);
                            setCharCount(e.target.value.length);
                        }}
                        className="bento-textarea"
                        placeholder="Paste the job description here to get started..."
                        maxLength={5000}
                    />
                    <div className="bento-card__footer">
                        <span className="char-counter">{charCount} / 5000</span>
                    </div>
                </motion.div>

                <motion.div className="bento-card bento-card--secondary" variants={fadeInUp}>
                    <div className="bento-card__header">
                        <span className="bento-card__icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </span>
                        <h2>Your Profile</h2>
                    </div>

                    <div className="upload-section">
                        <label className="section-label">
                            Resume
                            <span className="bento-badge bento-badge--accent">Recommended</span>
                        </label>
                        <label className="dropzone" htmlFor="resume">
                            {fileName ? (
                                <>
                                    <span className="dropzone__icon dropzone__icon--file">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                        </svg>
                                    </span>
                                    <p className="dropzone__file">{fileName}</p>
                                </>
                            ) : (
                                <>
                                    <span className="dropzone__icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="16 16 12 12 8 16" />
                                            <line x1="12" y1="12" x2="12" y2="21" />
                                            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                                        </svg>
                                    </span>
                                    <p className="dropzone__title">Upload resume</p>
                                    <p className="dropzone__subtitle">PDF or DOCX</p>
                                </>
                            )}
                            <input 
                                ref={resumeInputRef} 
                                onChange={handleFileChange}
                                hidden 
                                type="file" 
                                id="resume" 
                                name="resume" 
                                accept=".pdf,.docx" 
                            />
                        </label>
                    </div>

                    <div className="or-divider"><span>or</span></div>

                    <div className="self-description">
                        <label className="section-label" htmlFor="selfDescription">Describe yourself</label>
                        <textarea
                            onChange={(e) => setSelfDescription(e.target.value)}
                            id="selfDescription"
                            name="selfDescription"
                            className="bento-textarea bento-textarea--short"
                            placeholder="Your experience, skills, and background..."
                        />
                    </div>
                </motion.div>
            </motion.div>

            <motion.div className="action-section" variants={fadeInUp}>
                <p className="action-hint">AI analysis takes approximately 30 seconds</p>
                <motion.button
                    onClick={handleGenerateReport}
                    className="generate-btn"
                    whileTap={{ scale: 0.97 }}
                    disabled={!jobDescription || (!resumeInputRef.current?.files[0] && !selfDescription)}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    Generate Strategy
                </motion.button>
            </motion.div>

            {reports.length > 0 && (
                <motion.section className="recent-reports" variants={fadeInUp}>
                    <h2>Recent Plans</h2>
                    <div className="reports-grid">
                        {reports.map((report, index) => (
                            <motion.div 
                                key={report._id} 
                                className="report-card"
                                onClick={() => navigate(`/interview/${report._id}`)}
                                variants={fadeInUp}
                                whileHover={{ y: -4 }}
                                initial="initial"
                                animate="animate"
                                transition={{ delay: index * 0.05 }}
                            >
                                <div className="report-card__content">
                                    <h3>{report.title || 'Untitled Position'}</h3>
                                    <p className="report-card__date">
                                        {new Date(report.createdAt).toLocaleDateString('en-US', { 
                                            month: 'short', 
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </p>
                                </div>
                                <div className={`match-score ${report.matchScore >= 80 ? 'score--high' : report.matchScore >= 60 ? 'score--mid' : 'score--low'}`}>
                                    {report.matchScore}%
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            )}
        </motion.div>
    );
};

export default Home;
