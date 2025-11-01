import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function AdminPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline tracking-tight mb-4">Admin Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Welcome, Admin!</CardTitle>
          <CardDescription>
            This is the admin dashboard. You can manage users and other app settings here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Admin content goes here.</p>
        </CardContent>
      </Card>
    </div>
  )
}
