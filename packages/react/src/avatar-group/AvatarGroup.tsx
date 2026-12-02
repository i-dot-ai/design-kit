import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import Avatar from '../avatar/Avatar';

type AvatarGroupProps = ComponentPropsWithoutRef<'div'> & {
    class?: string;
    maxNumber?: number;
    fullNames?: string[];
    children?: ReactNode;
};

export default function AvatarGroup({ class: className, maxNumber, fullNames, children, ...rest }: AvatarGroupProps) {
    const classes = ["iai-avatar-group", className ?? ""].filter(Boolean).join(" ");
    const hidden = fullNames && maxNumber !== undefined ? fullNames.length - maxNumber : 0;
    const shown = hidden > 0 ? fullNames?.slice(0, maxNumber) : fullNames;

    return (
        <div className={classes} {...rest}>
            {shown
                ? shown.map((fullName, i) => <Avatar key={i} fullName={fullName} announceFullName />)
                : children ?? ""}
            {hidden > 0 && (
                <span className="iai-avatar iai-avatar--more">
                    <span aria-hidden="true">{`+${hidden}`}</span>
                    <span className="govuk-visually-hidden">{`and ${hidden} more ${hidden === 1 ? "person" : "people"}`}</span>
                </span>
            )}
        </div>
    );
}
