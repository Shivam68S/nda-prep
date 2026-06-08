function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-gray-100 pt-24">
      <div className="container mx-auto px-6 py-8">
        {children}
      </div>
    </div>
  );
}

export default Layout;