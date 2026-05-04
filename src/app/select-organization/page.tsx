import { OrganizationList } from '@clerk/nextjs';

export default function SelectOrganizationPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <OrganizationList
        afterSelectOrganizationUrl="/dashboard"
        afterCreateOrganizationUrl="/dashboard"
        hidePersonal
      />
    </div>
  );
}
