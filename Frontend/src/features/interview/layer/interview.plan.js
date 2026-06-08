import { generateInterviewPlan } from '../services/interview.api';

export const requestInterviewPlan = async (payload) => {
    return generateInterviewPlan(payload);
};
