import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function Reports() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Generate and view various reports for your platform
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Reports Center</CardTitle>
          <CardDescription>
            This page will contain report generation tools and historical reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <p>Reports functionality coming soon...</p>
            <p className="text-sm mt-2">This will include report generation, scheduling, and export options</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
