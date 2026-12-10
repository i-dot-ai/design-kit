/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CookieBannerProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CookieBanner(props: CookieBannerProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-cookie-banner", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} data-nosnippet="" role="region" aria-label="Cookie banner" {...rest}>
            {props.children ?? ""}
        </div>
    );
}
