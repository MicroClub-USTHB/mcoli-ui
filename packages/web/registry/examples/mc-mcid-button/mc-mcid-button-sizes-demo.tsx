import { McMcidButton } from '../../ui/mc-mcid-button';

export default function McMcidButtonSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <McMcidButton size="sm" />
      <McMcidButton size="md" />
      <McMcidButton size="lg" />
      <McMcidButton size="xl" />
    </div>
  );
}
