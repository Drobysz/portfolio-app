import s from "./style.module.scss";
import { useTranslations } from "next-intl";

export const Header = ()=> {
    const t = useTranslations("Services.hero");

    return (
        <header className={s.header_wrapper}>
            <div className={s.header_container}>
                <h1 className={s.title}>
                    Transformez votre site
                </h1>
                <p className={s.subtitle}>
                    grâce à 3D, parallax, interactive et bien d'autres animations
                </p>
            </div>
        </header>
    )
}
