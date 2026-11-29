import { DownloadBtn } from "@/components/index";
import cn from "classnames";
import { useTranslations } from "next-intl";

export const DownloadBntSample = ({mode}: {mode: 'mobile' | 'desktop'})=> {
	const t = useTranslations("Layout");

	// Visibility lives on a wrapper: the button's own module CSS sets
	// display: flex, which would override `hidden` on the same element.
	return (
		<div
			className={cn({
				['max-[850px]:hidden']: mode == 'desktop',
				['hidden max-[850px]:block']: mode == 'mobile',
			})}
		>
			<DownloadBtn
				href="/resume/CV_Drobyshevski.pdf"
				downloadFileName="Drobyshevski_CV"
			>
				{t("downloadCv")}
			</DownloadBtn>
		</div>
	)
}
