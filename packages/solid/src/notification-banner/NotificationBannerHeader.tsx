/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type NotificationBannerHeaderProps = JSX.IntrinsicElements['div'] & {
    class?: string;
    children?: JSX.Element;
};

export default function NotificationBannerHeader(props: NotificationBannerHeaderProps) {
    const rest = omit(props, "class", "children");
    const classes = () =>
        ["govuk-notification-banner__header", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class={classes()} {...rest}>
            {props.children ?? ""}
        </div>
    );
}
