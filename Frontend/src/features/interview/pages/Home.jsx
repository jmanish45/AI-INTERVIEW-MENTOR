import React from 'react';
import '../style/home.scss';
import { useInterviewPlan } from '../hooks/useInterviewPlan';

const Home = () => {
    const { state, setField, generatePlan, loading } = useInterviewPlan();

    return (
        <main className="interview-plan">
            <section className="hero">
                <h1>
                    Create Your Custom <span>Interview Plan</span>
                </h1>
                <p>
                    Let our AI analyze the job requirements and your unique profile to
                    build a winning strategy.
                </p>
            </section>

            <section className="plan-card">
                <div className="panel left">
                    <div className="panel-header">
                        <div className="panel-title">
                            <span className="panel-icon">JD</span>
                            <h2>Target Job Description</h2>
                        </div>
                        <span className="tag required">Required</span>
                    </div>
                    <div className="panel-body">
                        <textarea
                            name="jobDescription"
                            placeholder="Paste the full job description here..."
                            value={state.jobDescription}
                            onChange={(event) =>
                                setField('jobDescription', event.target.value)
                            }
                        />
                        <div className="char-count">0 / 5000 chars</div>
                    </div>
                </div>

                <div className="panel right">
                    <div className="panel-header">
                        <div className="panel-title">
                            <span className="panel-icon">P</span>
                            <h2>Your Profile</h2>
                        </div>
                    </div>

                    <div className="subsection">
                        <div className="subhead">
                            <p>Upload Resume</p>
                            <span className="tag best">Best Results</span>
                        </div>
                        <div className="upload-card">
                            <input
                                type="file"
                                name="resume"
                                id="resume"
                                accept=".pdf,.doc,.docx"
                                onChange={(event) =>
                                    setField(
                                        'resumeFile',
                                        event.target.files?.[0] || null
                                    )
                                }
                            />
                            <label htmlFor="resume">
                                <span className="upload-icon">UP</span>
                                <span className="upload-title">
                                    Click to upload or drag &amp; drop
                                </span>
                                <span className="upload-meta">PDF or DOCX (Max 5MB)</span>
                            </label>
                        </div>
                    </div>

                    <div className="divider">
                        <span>OR</span>
                    </div>

                    <div className="subsection">
                        <div className="subhead">
                            <p>Quick Self-Description</p>
                        </div>
                        <textarea
                            className="self-textarea"
                            name="selfDescription"
                            placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            value={state.selfDescription}
                            onChange={(event) =>
                                setField('selfDescription', event.target.value)
                            }
                        />
                    </div>

                    <div className="info-alert">
                        <span className="info-dot" />
                        <p>
                            Either a <strong>Resume</strong> or a <strong>Self Description</strong>{' '}
                            is required to generate a personalized plan.
                        </p>
                    </div>
                </div>
            </section>

            <section className="footer-row">
                <p className="footer-note">
                    AI-Powered Strategy Generation - Approx 30s
                </p>
                <button
                    className="cta-button"
                    type="button"
                    onClick={generatePlan}
                    disabled={loading}
                >
                    Generate My Interview Strategy
                </button>
            </section>
        </main>
    );
};

export default Home;
