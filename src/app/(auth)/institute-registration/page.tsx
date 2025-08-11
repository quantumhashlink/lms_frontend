import { InstituteRegistrationForm } from "@/components/shared/institute-registration-form";

export default function InstituteRegistrationPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Institute Registration</h1>
          <p className="text-gray-600">Provide details about your educational institution</p>
        </div>
        <InstituteRegistrationForm />
      </div>
    </div>
  );
}
