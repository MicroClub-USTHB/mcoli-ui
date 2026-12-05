import { McMcidButton } from '../../ui/mc-mcid-button';

export default function McMcidButtonAppearancesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <McMcidButton appearance="filled" />
      <McMcidButton appearance="primary" />
      <McMcidButton appearance="outline" />
    </div>
  );
}
