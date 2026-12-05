export type FaqElement = {
    id: number;
};

export interface FaqCardInterface {
    faqEl: FaqElement;
    faqId: number;
    questionId: number;
    handleClick: (id: number)=> void;
};