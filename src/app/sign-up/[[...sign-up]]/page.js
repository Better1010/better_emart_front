import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: '#f0fdf4' }}>
      <div className="bg-white rounded-lg shadow-2xl border border-green-300 p-8">
        <SignUp 
          appearance={{
            baseTheme: undefined,
            variables: {
              colorBackground: '#f0fdf4',
              colorPrimary: '#50AA1B',
              colorInputBorder: '#166534',
              colorInputText: '#1f2937',
              colorText: '#1f2937',
              colorTextSecondary: '#4b5563',
              borderRadius: '0.5rem',
            },
            elements: {
              rootBox: {
                width: '100%',
                backgroundColor: '#f0fdf4',
              },
              card: {
                backgroundColor: 'transparent',
                boxShadow: 'none',
                border: 'none',
              },
              formButtonPrimary: {
                backgroundColor: '#50AA1B !important',
                color: '#ffffff !important',
                fontSize: '1rem',
                fontWeight: '600',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                transition: 'background-color 0.2s',
              },
              formButtonPrimary__hover: {
                backgroundColor: '#3d7f14 !important',
              },
              formButtonPrimary__active: {
                backgroundColor: '#2d5a0f !important',
              },
              formFieldInput: {
                backgroundColor: '#ffffff',
                borderColor: '#166534 !important',
                borderWidth: '2px',
                borderRadius: '0.5rem',
                color: '#1f2937',
                fontSize: '1rem',
              },
              formFieldInput__focus: {
                borderColor: '#50AA1B !important',
                boxShadow: '0 0 0 3px rgba(80, 170, 27, 0.1)',
              },
              headerTitle: {
                color: '#1f2937',
                fontSize: '1.875rem',
                fontWeight: '700',
              },
              headerSubtitle: {
                color: '#4b5563',
                fontSize: '0.875rem',
              },
              socialButtonsBlockButton: {
                backgroundColor: '#ffffff',
                borderColor: '#d1d5db',
                color: '#1f2937',
                borderRadius: '0.5rem',
              },
              socialButtonsBlockButton__hover: {
                backgroundColor: '#f9fafb',
              },
              footerActionLink: {
                color: '#50AA1B',
                textDecoration: 'none',
              },
              footerActionLink__hover: {
                color: '#3d7f14',
              },
            }
          }}
        />
      </div>
    </div>
  )
}
