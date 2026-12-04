import { Avatar, AvatarGroup } from "@i-dot-ai-npm/component-library-react";

export default function Example() {
  return (
    <AvatarGroup>
      <Avatar size="small" fullName="Anthony Joshua" announceFullName />
      <Avatar fullName="Anthony Joshua" announceFullName />
      <Avatar size="large" fullName="Anthony Joshua" announceFullName />
    </AvatarGroup>
  );
}
