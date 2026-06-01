import { signInWithGoogle } from './actions'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-black text-white font-mono flex flex-col items-center justify-center p-8">
      <div className="flex flex-col items-center gap-6 max-w-sm text-center">
        <h1 className="text-3xl font-bold tracking-widest lowercase" style={{ fontVariant: 'small-caps' }}>
          fitness dashboard
        </h1>
        
        <p className="text-gray-400 text-sm tracking-wide lowercase">
          track your body. own your data.
        </p>
        
        <form action={signInWithGoogle} className="w-full mt-8">
          <button 
            type="submit"
            className="w-full py-3 px-6 border border-white bg-transparent text-white font-mono lowercase hover:bg-white hover:text-black transition-colors"
          >
            continue with google
          </button>
        </form>
      </div>
    </div>
  )
}
