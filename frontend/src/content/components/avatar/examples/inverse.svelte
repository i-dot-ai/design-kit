<script>
  import { Avatar, AvatarGroup } from "@i-dot-ai-npm/component-library-svelte";
</script>

<div class="component-container--inverse">
  <AvatarGroup class="iai-avatar-group--inverse">
    <Avatar fullName="Anthony Joshua" />
    <p class="govuk-body">Anthony Joshua</p>
  </AvatarGroup>
  <br />
  <Avatar inverse fullName="Anthony Joshua" announceFullName />
</div>
