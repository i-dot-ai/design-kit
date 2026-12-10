/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type PhaseBannerProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function PhaseBanner(props: PhaseBannerProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-phase-banner govuk-width-container", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            <p class="govuk-phase-banner__content">
                {props.children ?? ""}
            </p>
        </div>
    );
}
