/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type NotificationBannerContentProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function NotificationBannerContent(props: NotificationBannerContentProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-notification-banner__content", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
