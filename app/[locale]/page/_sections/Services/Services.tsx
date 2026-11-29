"use client";

import s from "./style.module.scss";
import { useScroll } from "framer-motion";
import { CSSProperties, useRef } from "react";
import services from "@/data_json/services.json";
import {
    Card,
} from "./_components";
import { Service } from "./types";

const serviceList = services as Service[];

export const Services = ()=> {
    const refTunnel = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: refTunnel,
        offset: ["start start", "end end"]
    });

    return (
        <section
            className={s.services_container}
            // The min-height is computed in CSS from the card count, so the
            // server HTML already has the right height for each breakpoint.
            style={{ "--cards": serviceList.length } as CSSProperties}
            ref={refTunnel}
        >
            {serviceList.map((svc, i) =>
                <div
                    key={svc.id}
                    className={s.card_container}
                    style={{
                        top: `calc(-10% + ${i * 25}px)`
                    }}
                >
                    <Card 
                        order={i}
                        progress={scrollYProgress}
                        cardLen={serviceList.length}
                        service={svc}
                    />
                </div>
            )}
        </section>
    )
}
