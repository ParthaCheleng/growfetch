
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// Define the User interface matching the JSONPlaceholder data structure
// This ensures type safety when accessing user properties
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// Function to fetch data from the API
// This is an async function that returns a Promise resolving to an array of Users
async function getData(): Promise<User[]> {
  // Fetching data from the JSONPlaceholder API
  // We use the fetch API which is built into Next.js/Node
  const res = await fetch('https://jsonplaceholder.typicode.com/users');

  // Check if the response is ok (status code 200-299)
  if (!res.ok) {
    // If response is not ok, throw an error to be handled by Next.js error boundary
    throw new Error('Failed to fetch data');
  }

  // Parse the JSON data from the response stream
  return res.json();
}

// Main Page component
// This is an async Server Component by default in Next.js 13+ App Router
export default async function Page() {
  // Fetch the data on the server side
  const data = await getData();

  // Slice the data to get only the first 10 users
  // Although JSONPlaceholder returns 10 users, this safeguards against larger datasets
  const users = data.slice(0, 10);

  return (
    // Main container with responsive padding and centering
    <div className="container mx-auto p-4 space-y-8">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-center mb-6">Team Directory</h1>

      {/* 
        Section 1: Raw JSON Display 
        This is for verification purposes as requested.
        We use a pre tag to preserve formatting.
      */}
      <section className="bg-muted p-4 rounded-lg overflow-auto max-h-64 border">
        <h2 className="text-xl font-semibold mb-2">Raw JSON Verification</h2>
        {/* JSON.stringify with generic indentation for readability */}
        <pre className="text-sm font-mono whitespace-pre-wrap break-all">
          {JSON.stringify(users, null, 2)}
        </pre>
      </section>

      {/* 
        Section 2: Responsive Grid of Cards
        - grid-cols-1: 1 column on mobile (default)
        - md:grid-cols-3: 3 columns on medium screens and up (desktop)
        - gap-6: Adds space between grid items
      */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Map through the users array to generate a Card for each user */}
        {users.map((user) => (
          // Use the User ID as a unique key for React reconciliation
          <Card key={user.id} className="hover:shadow-lg transition-shadow">
            {/* Card Header containing the User's Name and Username */}
            <CardHeader>
              <CardTitle>{user.name}</CardTitle>
              <CardDescription>@{user.username}</CardDescription>
            </CardHeader>
            {/* Card Content containing User's Email and other details */}
            <CardContent>
              <div className="space-y-2 text-sm text-gray-600">
                {/* Email Field - using 'break-all' to prevent overflow on small screens */}
                <p className="break-all">
                  <span className="font-semibold">Email:</span> {user.email}
                </p>
                {/* Phone Field */}
                <p>
                  <span className="font-semibold">Phone:</span> {user.phone}
                </p>
                {/* Company Field */}
                <p>
                  <span className="font-semibold">Company:</span> {user.company.name}
                </p>
                {/* Website Link */}
                <p>
                  <span className="font-semibold">Website:</span>
                  <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline ml-1">
                    {user.website}
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
