import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <SignUp 
          appearance={{
            elements: {
              rootBox: 'mx-auto',
              card: 'backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl',
              headerTitle: 'text-white',
              headerSubtitle: 'text-purple-100',
              socialButtonsBlockButton: 'bg-white/10 border-white/20 text-white hover:bg-white/20',
              formButtonPrimary: 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700',
              formFieldInput: 'bg-white/10 border-white/20 text-white',
              formFieldLabel: 'text-purple-100',
              footerActionLink: 'text-yellow-300 hover:text-yellow-200',
            },
          }}
          routing="path"
          path="/sign-up"
          signInUrl="/sign-in"
        />
      </div>
    </div>
  );
}

