/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type BreadcrumbsProps = JSX.IntrinsicElements['nav'] & {
    inverse?: boolean;
    collapseOnMobile?: boolean;
    class?: string;
    children?: JSX.Element;
};

export default function Breadcrumbs(props: BreadcrumbsProps) {
    const rest = omit(props, "inverse", "collapseOnMobile", "class", "children");
    const classes = () =>
        [
            "govuk-breadcrumbs",
            props.inverse ? "govuk-breadcrumbs--inverse" : "",
            props.collapseOnMobile ? "govuk-breadcrumbs--collapse-on-mobile" : "",
            props.class ?? "",
        ]
            .filter(Boolean)
            .join(" ");

    return (
        <nav class={classes()} aria-label="Breadcrumb" {...rest}>
            <ol class="govuk-breadcrumbs__list">
                {props.children ?? ""}
            </ol>
        </nav>
    );
}
