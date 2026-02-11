import { SignIn } from '@clerk/nextjs'

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-green-50">
      <div className="bg-white rounded-lg shadow-2xl border border-green-200 p-8">
        <SignIn 
          appearance={{
            variables: {
              colorBackground: '#f0fdf4', // Light green background
              colorPrimary: '#50AA1B', // Primary green color
              colorInputBorder: '#166534', // Deep green border
              colorText: '#1f2937', // Dark text
              colorTextSecondary: '#4b5563', // Gray text
              borderRadius: '0.5rem',
            },
            elements: {
              rootBox: {
                backgroundColor: '#f0fdf4',
              },
              card: {
                backgroundColor: 'transparent',
                boxShadow: 'none',
              },
              formButtonPrimary: {
                backgroundColor: '#50AA1B',
                color: '#ffffff',
                '&:hover': {
                  backgroundColor: '#3d7f14',
                },
              },
              formFieldInput: {
                borderColor: '#166534',
                borderWidth: '2px',
                '&:focus': {
                  borderColor: '#50AA1B',
                },
              },
              headerTitle: {
                color: '#1f2937',
              },
              headerSubtitle: {
                color: '#4b5563',
              },
              socialButtonsBlockButton: {
                backgroundColor: '#ffffff',
                borderColor: '#d1d5db',
                color: '#1f2937',
                '&:hover': {
                  backgroundColor: '#f9fafb',
                },
              },
              footerActionLink: {
                color: '#50AA1B',
                '&:hover': {
                  color: '#3d7f14',
                },
              },
            }
          }}
        />
      </div>
    </div>
  )
}
