import { McMcidButton } from '../../ui/mc-mcid-button';

export default function McMcidButtonLabelsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <McMcidButton text="signin" />
      <McMcidButton text="signup" />
      <McMcidButton text="continue" />
      <McMcidButton appearance="outline" isLoading>
        Signing in
      </McMcidButton>
    </div>
  );
}
