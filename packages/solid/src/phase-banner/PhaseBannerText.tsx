/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PhaseBannerTextProps = JSX.IntrinsicElements['span'] & {
    class?: string;
    children?: JSX.Element;
};

export default function PhaseBannerText(props: PhaseBannerTextProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-phase-banner__text", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <span class={classes()} {...rest}>
            {props.children ?? ""}
        </span>
    );
}
