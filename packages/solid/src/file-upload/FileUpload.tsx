/** @jsxImportSource @solidjs/web */

import { omit } from "solid-js";
import type { JSX } from "@solidjs/web";

type FileUploadProps = JSX.IntrinsicElements['input'] & {
    class?: string;
};

export default function FileUpload(props: FileUploadProps) {
    const rest = omit(props, "class");
    const classes = () =>
        ["govuk-file-upload", props.class ?? ""].filter(Boolean).join(" ");

    return (
        <div class="govuk-file-upload-wrapper" data-module="govuk-file-upload">
            <input class={classes()} type="file" {...rest} />
        </div>
    );
}
