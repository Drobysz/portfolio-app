import { AnchorHTMLAttributes, DetailedHTMLProps } from "react";

export interface DonwloadBtnProps extends Omit<
    DetailedHTMLProps<AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement>,
    "href" | "download"
>{
    duration?: number;
    clockwise?: boolean;
    href: string;
    downloadFileName: string;
};

export enum Direction {
    top, 
    right,
    bottom,
    left
};