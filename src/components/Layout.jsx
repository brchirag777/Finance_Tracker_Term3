import NavbarComponent from "./NavbarComponent"

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <NavbarComponent />
      
      <main className="p-6 max-w-6xl mx-auto">
        {children}
      </main>
    </div>
  )
}