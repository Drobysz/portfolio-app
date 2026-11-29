import { motion, MotionValue } from "framer-motion";
import { useTranslations } from "next-intl";

export const SMicon = ({
	img,
	title,
	iconSize
}:{
	img: string,
	title: string,
	iconSize: MotionValue<number>
})=> {
	const t = useTranslations("Alt");

	return (
		<motion.img
			className="p-2"
			src={img}
			style={{ 
				width: iconSize,
				height: iconSize 
			}}
			alt={t("social", { network: title })}
		/>
	)
}