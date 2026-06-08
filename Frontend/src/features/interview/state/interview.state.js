export const initialInterviewState = {
    jobDescription: '',
    resumeFile: null,
    selfDescription: '',
};

export const updateInterviewState = (prevState, patch) => {
    return { ...prevState, ...patch };
};
