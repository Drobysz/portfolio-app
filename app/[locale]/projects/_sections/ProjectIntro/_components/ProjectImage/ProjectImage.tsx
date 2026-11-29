"use client";

import { AnimatePresence, motion } from "framer-motion";
import { variantsBackgroundContent } from "../AnimationProps";
import { Project } from "@/interfaces";
import { FullScreenSpin } from "@/components";
import s from "./style.module.scss";
import { useTranslations } from "next-intl";

export const ProjectImage = ({
	project
}: {
	project: Project
})=> {
	const tAlt = useTranslations("Alt");

	if (!project) return <FullScreenSpin />;

	return (
		<AnimatePresence>
			<motion.div 
				key={`main_img_${project.slug}`}
				className={s.body}
				role="img"
				aria-label={tAlt("projectImage", { title: project.title })}
				style={{
					backgroundImage: `url(${project.project_image_url})`,
					backgroundSize: "cover",
				}}
				variants={variantsBackgroundContent}
				initial="hidden"
				animate="visible"
			/>
		</AnimatePresence>
	)
}