/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CookieBannerHeadingProps = JSX.IntrinsicElements['h2'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CookieBannerHeading(props: CookieBannerHeadingProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-cookie-banner__heading govuk-heading-m", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <h2 class={classes()} {...rest}>
            {props.children ?? ""}
        </h2>
    );
}
