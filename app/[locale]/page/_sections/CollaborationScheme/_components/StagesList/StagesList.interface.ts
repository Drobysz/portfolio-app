import { CollaborationStage } from "@/components/animations/CollaborationStagesAnimation";
import { DetailedHTMLProps, HTMLAttributes } from "react";

export interface StageCardProps 
extends DetailedHTMLProps<HTMLAttributes<HTMLLIElement>, HTMLLIElement>
{
    stage: CollaborationStage;
    idx: number;
    title: string;
};