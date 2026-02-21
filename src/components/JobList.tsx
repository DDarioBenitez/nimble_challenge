import { useState, useEffect } from "react";
import JobCard from "./JobCard";
import SkeletonCard from "./SkeletonCard";
import { getCandidateData, getJobsData } from "../services";
import LoginForm from "./LoginForm";
import Toast from "./Toast";
import { submitApplication } from "../services/api";
import { Job, Candidate, JobStatus, ToastData } from "../types";

export default function JobList() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [candidateData, setCandidateData] = useState<Candidate | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [toast, setToast] = useState<ToastData | null>(null);
    const [jobStatuses, setJobStatuses] = useState<Record<string, JobStatus>>({});

    const fetchCandidateData = (email: string) => {
        getCandidateData(email).then((data) => {
            if (data.error || !data.uuid) {
                setToast({ message: "No information found. Please try again.", type: "error" });
                return;
            }
            setCandidateData(data as Candidate);
        });
    };

    const onSubmitApplication = (jobId: string, repoUrl: string) => {
        if (!candidateData) return;
        
        setJobStatuses((prev) => ({ ...prev, [jobId]: "loading" }));
        submitApplication(candidateData.candidateId, jobId, repoUrl, candidateData.uuid, candidateData.applicationId)
            .then((response) => {
                if (response.ok) {
                    setJobStatuses((prev) => ({ ...prev, [jobId]: "success" }));
                    setToast({ message: "Application submitted successfully!", type: "success" });
                } else {
                    setJobStatuses((prev) => ({ ...prev, [jobId]: "idle" }));
                    setToast({ message: response.error || "Failed to submit application", type: "error" });
                }
            })
            .catch(() => {
                setJobStatuses((prev) => ({ ...prev, [jobId]: "idle" }));
                setToast({ message: "Error connecting to server", type: "error" });
            });
    };

    useEffect(() => {
        if (candidateData) {
            getJobsData()
                .then((data) => {
                    if (Array.isArray(data)) {
                        setJobs(data as Job[]);
                    } else {
                        setError("Could not load positions");
                        setToast({ message: "Error loading positions", type: "error" });
                    }
                })
                .catch(() => {
                    setError("Error connecting to server");
                    setToast({ message: "Error connecting to server", type: "error" });
                })
                .finally(() => setLoading(false));
        }
    }, [candidateData]);

    const closeToast = () => setToast(null);

    if (!candidateData) {
        return <LoginForm onSubmit={fetchCandidateData} />;
    }

    return (
        <>
            <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pt-20 px-6 pb-16">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-zinc-900 dark:bg-white rounded-xl mb-4">
                        <svg className="w-6 h-6 text-white dark:text-zinc-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Open Positions</h1>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Apply to join our team</p>
                </div>

                {!loading && jobs.length === 0 && !error ? (
                    <div className="flex flex-col items-center justify-center py-16">
                        <svg className="w-16 h-16 text-zinc-300 dark:text-zinc-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                        <p className="text-lg font-medium text-zinc-600 dark:text-zinc-400">No positions available</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">Please try again later</p>
                    </div>
                ) : (
                    <div className="space-y-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full mx-auto">
                        {loading ? (
                            <>
                                <SkeletonCard />
                                <SkeletonCard />
                            </>
                        ) : (
                            jobs.map((job, index) => (
                                <div
                                    key={job.id}
                                    className="animate-fade-in-up opacity-0"
                                    style={{ animationDelay: `${index * 80}ms`, animationFillMode: "forwards" }}
                                >
                                    <JobCard job={job} showToast={setToast} onSubmit={onSubmitApplication} status={jobStatuses[job.id] || "idle"} />
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {toast && <Toast message={toast.message} type={toast.type} onClose={closeToast} />}
        </>
    );
}
