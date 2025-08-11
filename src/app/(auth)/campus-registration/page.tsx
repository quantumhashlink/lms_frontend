import { CampusRegistrationForm } from "@/components/shared/campus-registration-form";

export default function CampusRegistrationPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Campus Registration</h1>
          <p className="text-gray-600">Add campus details to your institution</p>
        </div>
        <CampusRegistrationForm />
      </div>
    </div>
  );
}
