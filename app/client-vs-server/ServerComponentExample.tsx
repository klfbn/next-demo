// This is a Server Component (no "use client" directive)
// It can fetch data directly on the server

export default async function ServerComponentExample() {
  // Simulate fetching data (in a real app, this would be a real API call)
  // Since this is a demo, we'll just return static data
  // In production, you could do: const data = await fetch('https://api.example.com/data');
  
  const data = {
    title: "Server Component Data",
    message: "This data was fetched on the server!",
    timestamp: new Date().toISOString(),
    note: "No JavaScript was sent to the client for this fetch.",
  };

  return (
    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
      <h3 className="font-bold text-blue-700 dark:text-blue-300 mb-2">
        {data.title}
      </h3>
      <p className="text-blue-600 dark:text-blue-400 mb-2">{data.message}</p>
      <p className="text-xs text-blue-500 dark:text-blue-500">
        Fetched at: {data.timestamp}
      </p>
      <p className="text-xs text-blue-500 dark:text-blue-500 mt-2">
        {data.note}
      </p>
    </div>
  );
}


