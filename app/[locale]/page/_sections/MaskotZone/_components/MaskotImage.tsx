"use client";

import { 
	LevitatingImg 
} from '@/components/animations/LevitatingElement/LevitatingImg';
import { useTranslations } from 'next-intl';

export const MaskotImage = ()=> {
	const t = useTranslations("Services.mascot");

	return (
		<LevitatingImg 
			src='/logo.png' 
			width={300}
			height={800}
			// Scaled down in CSS so the server HTML has the right size.
			className="max-[620px]:w-[200px]"
			alt={t("imageAlt")}
		/>
	)
}
