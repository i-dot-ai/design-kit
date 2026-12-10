/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type CookieBannerContentProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function CookieBannerContent(props: CookieBannerContentProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-cookie-banner__content", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
