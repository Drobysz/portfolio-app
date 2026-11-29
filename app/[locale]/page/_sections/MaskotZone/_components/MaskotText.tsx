import { press2p } from '@/fonts/fonts';
import cn from 'classnames';
import { useTranslations } from 'next-intl';

export const MaskotText = ()=> {
	const t = useTranslations("Services.mascot");

	return (
		<p className={cn(
			"text-center text-white text-sm",
			"max-w-175",
			"max-[820px]:text-sm max-[820px]:max-w-100",
			"max-[620px]:text-xs",
			press2p.className
		)}>
			Aussi mon point fort est la flexibilité. Je suis prêt à m'adapter à vous. Vous doutez du résultat? Pour le test, je peux faire une page gratuitement. Vous voulez diviser le paiement en parties? Je peux accepter le paiement par versements (klarna). Avez-vous un petit budget? Je peux prendre un tiers du prix en échange d'une Commission.
		</p>
	)
}
