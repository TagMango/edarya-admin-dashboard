import { useState, useEffect } from 'react'
import { Users, TrendingUp, FileText, Star } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { dashboardApi, DashboardTilesResponse } from '@/services/api'
import { useNavigate } from 'react-router-dom'

export function Dashboard() {
  const [dashboardData, setDashboardData] = useState<DashboardTilesResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        const data = await dashboardApi.getTiles()
        setDashboardData(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching dashboard data:', err)
        setError('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const stats = [
    // add a tile for total active creators
    {
        title: 'Creators',
        value: dashboardData?.creators?.length,
        description: 'Total active creators in the platform',
        loading: loading,
        icon: Star,
    },
    {
      title: 'Users',
      value: dashboardData ? dashboardData.dashboardTiles.totalUsers.toLocaleString() : '...',
      change: '+12%',
      changeType: 'positive',
      icon: Users,
      description: 'Active users engaged',
      loading: loading
    },
    {
      title: 'Revenue',
      value: dashboardData ? `₹${dashboardData.dashboardTiles.totalRevenue.toLocaleString()}` : '...',
      change: '+8.2%',
      changeType: 'positive',
      icon: TrendingUp,
      description: 'Total revenue generated',
      loading: loading
    },
    {
      title: 'Orders',
      value: dashboardData ? dashboardData.dashboardTiles.totalOrders.toLocaleString() : '...',
      change: '+5.1%',
      changeType: 'positive',
      icon: FileText,
      description: 'Orders processed',
      loading: loading
    },
  ]

  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-red-600 text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your admin dashboard. Here's an overview of your platform.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              {stat.icon && <stat.icon className="h-4 w-4 text-muted-foreground" />}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stat.loading ? (
                  <div className="animate-pulse bg-muted h-8 w-20 rounded"></div>
                ) : (
                  stat.value
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Creators</CardTitle>
            <CardDescription>
              Overview of lifetime performance of creators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {loading ? (
                <div className="animate-pulse space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between gap-4 p-3 rounded-lg border">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 bg-muted rounded-full"></div>
                        <div className="space-y-2">
                          <div className="h-4 bg-muted rounded w-24"></div>
                          <div className="h-3 bg-muted rounded w-16"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-16"></div>
                        <div className="h-4 bg-muted rounded w-20"></div>
                        <div className="h-3 bg-muted rounded w-12"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : dashboardData?.creators?.map((creator) => (
                <div onClick={() => navigate(`/analytics/${creator.creator}`)} key={creator._id} className="flex items-center justify-between gap-4 p-3 rounded-lg border hover:bg-accent transition-colors">
                  {/* Avatar */}
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-muted text-lg font-bold text-primary">
                      {creator.title?.charAt(0) ?? "?"}
                    </div>
                    <div>
                      <div className="font-medium">{creator.title}</div>
                      <div className="text-xs text-muted-foreground">{creator.host}</div>
                    </div>
                  </div>
                  {/* Stats */}
                  <div className="flex flex-col items-end text-right">
                    <div className="text-sm">
                      <span className="font-semibold">{creator.orderCount}</span> orders
                    </div>
                    <div className="text-sm">
                      <span className="font-semibold">₹{creator.revenue.toLocaleString()}</span> revenue
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {creator.userCount} users
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}
