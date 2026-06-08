import { useState } from 'react';
import { initialInterviewState, updateInterviewState } from '../state/interview.state';
import { requestInterviewPlan } from '../layer/interview.plan';

export const useInterviewPlan = () => {
    const [state, setState] = useState(initialInterviewState);
    const [loading, setLoading] = useState(false);

    const setField = (name, value) => {
        setState((prev) => updateInterviewState(prev, { [name]: value }));
    };

    const generatePlan = async () => {
        setLoading(true);
        try {
            await requestInterviewPlan(state);
        } finally {
            setLoading(false);
        }
    };

    return { state, setField, generatePlan, loading };
};
