/** @jsxImportSource @solidjs/web */

import { createEffect, For, Show, omit } from "solid-js";
import { Dynamic } from "@solidjs/web";
import type { JSX } from "@solidjs/web";
import { initChart, formatChartValue } from "@i-dot-ai-npm/component-library-frontend";
import type { ChartData, ChartGridLines, ChartHeadingLevel, ChartVariant } from "@i-dot-ai-npm/component-library-frontend";
import Details from "../details/Details";
import DetailsSummary from "../details/DetailsSummary";
import DetailsText from "../details/DetailsText";
import Table from "../table/Table";
import TableCaption from "../table/TableCaption";
import TableHead from "../table/TableHead";
import TableBody from "../table/TableBody";
import TableRow from "../table/TableRow";
import TableHeader from "../table/TableHeader";
import TableCell from "../table/TableCell";

type ChartProps = Omit<JSX.IntrinsicElements["div"], "children" | "title"> & {
    variant: ChartVariant;
    /** Shown as the heading and the table caption, and used as the chart's accessible name. */
    title: string;
    /** A short summary of what the chart shows. Shown under the title and read out with the chart. */
    description?: string;
    /** The title's heading level. Defaults to 3. */
    headingLevel?: ChartHeadingLevel;
    data: ChartData;
    /** Formats values in the table, on the axes, in tooltips and in value labels. Defaults to en-GB number formatting. */
    format?: (value: number) => string;
    /** Plots `null` values as 0, keeping a line unbroken; the table still shows –. Intended for line and area charts. */
    showNullValuesAsZero?: boolean;
    /** Which grid lines to draw. Defaults to the lines along the value axis: horizontal on line, area and bar charts, vertical on horizontal-bar. */
    gridLines?: ChartGridLines;
    class?: string;
};

export default function Chart(props: ChartProps) {
    const rest = omit(props, "variant", "title", "description", "headingLevel", "data", "format", "showNullValuesAsZero", "gridLines", "class");
    let el: HTMLDivElement | undefined;

    const classes = () =>
        ["iai-chart", `iai-chart--${props.variant}`, props.class ?? ""].filter(Boolean).join(" ");
    // Pie and doughnut colour each label from the first dataset's colour list.
    const sliceColours = () => {
        const colour = props.data.datasets[0]?.colour;
        return Array.isArray(colour) ? colour : [];
    };

    createEffect(
        () => {
            // Track everything that ends up in the table, so the chart redraws when it changes.
            JSON.stringify([props.data, props.variant, props.title, props.description]);
            return { format: props.format, showNullValuesAsZero: props.showNullValuesAsZero, gridLines: props.gridLines };
        },
        (options) => {
            let chart: ReturnType<typeof initChart>;
            let cancelled = false;
            // Draw after Solid has updated the table.
            queueMicrotask(() => {
                if (!cancelled && el) chart = initChart(el, options);
            });
            return () => {
                cancelled = true;
                chart?.destroy();
            };
        },
    );

    return (
        <div ref={el} class={classes()} data-module="iai-chart" data-iai-chart-grid-lines={props.gridLines} {...rest}>
            <Dynamic component={`h${props.headingLevel ?? 3}`} class="govuk-heading-m">
                {props.title}
            </Dynamic>
            <Show when={props.description}>
                <p class="govuk-body iai-chart__description">{props.description}</p>
            </Show>
            <Details>
                <DetailsSummary>Show data<span class="govuk-visually-hidden"> for {props.title}</span></DetailsSummary>
                <DetailsText>
                    <Table>
                        <TableCaption size="small">{props.title}</TableCaption>
                        <TableHead>
                            <TableRow>
                                <TableHeader>{props.data.heading}</TableHeader>
                                <For each={props.data.datasets}>
                                    {(dataset) => (
                                        <TableHeader
                                            numeric
                                            data-iai-chart-colour={Array.isArray(dataset.colour) ? undefined : dataset.colour}
                                            data-iai-chart-line={dataset.line}
                                        >
                                            {dataset.label}
                                        </TableHeader>
                                    )}
                                </For>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <For each={props.data.labels}>
                                {(label, row) => (
                                    <TableRow>
                                        <TableHeader scope="row" data-iai-chart-colour={sliceColours()[row()]}>
                                            {label}
                                        </TableHeader>
                                        <For each={props.data.datasets}>
                                            {(dataset) => {
                                                const value = () => dataset.data[row()];
                                                return (
                                                    <TableCell numeric data-value={props.format && value() != null ? value() : undefined}>
                                                        {value() == null ? "–" : props.format ? props.format(value()!) : formatChartValue(value()!)}
                                                    </TableCell>
                                                );
                                            }}
                                        </For>
                                    </TableRow>
                                )}
                            </For>
                        </TableBody>
                    </Table>
                </DetailsText>
            </Details>
        </div>
    );
}
