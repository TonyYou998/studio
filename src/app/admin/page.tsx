import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FileText, Settings, ShieldCheck, Users } from "lucide-react"

export default function AdminPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold font-headline tracking-tight mb-4">
        Admin Dashboard
      </h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users /> User Management
            </CardTitle>
            <CardDescription>
              Create, edit, and delete user accounts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Manage Users</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck /> Role Management
            </CardTitle>
            <CardDescription>Assign roles and permissions to users.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Manage Roles</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings /> System Configuration
            </CardTitle>
            <CardDescription>
              Adjust application-wide settings and parameters.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Configure System</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText /> View Logs
            </CardTitle>
            <CardDescription>
              Review audit trails and system activity logs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button>View Logs</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
