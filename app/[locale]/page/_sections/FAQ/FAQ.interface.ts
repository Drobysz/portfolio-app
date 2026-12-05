export type FaqElement = {
    id: number;
    question: string;
    response: string;
};

export interface FaqCardInterface {
    faqEl: FaqElement;
    faqId: number;
    questionId: number;
    handleClick: (id: number)=> void;
};