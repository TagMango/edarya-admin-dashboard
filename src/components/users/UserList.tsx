import { useState, useEffect, useCallback } from 'react'
import { Search, Filter, ChevronLeft, ChevronRight, Download, LoaderCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { dashboardApi, Mango, User } from '@/services/api'
import { UserDetailsDrawer } from './UserDetailsDrawer'

interface UserListProps {
  creatorId: string,
  mangoes: Mango[],
  totalUsers: number
}

export function UserList({ creatorId, totalUsers, mangoes }: UserListProps) {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [mangoFilter, setMangoFilter] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [limit] = useState(25)
  const [isMangoDropdownOpen, setIsMangoDropdownOpen] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  
  // Drawer state
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest('#mango-filter-container')) {
        setIsMangoDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Fetch data function
  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const usersResponse = await dashboardApi.getUsers({
        creator: creatorId,
        mango: mangoFilter.length > 0 ? mangoFilter : undefined,
        page: currentPage,
        limit: limit,
        search: searchTerm !== '' ? searchTerm : undefined,
      })
      setUsers(usersResponse)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }, [creatorId, currentPage, limit, mangoFilter, searchTerm])

  // Initial data fetch and page change fetch
  useEffect(() => {
    if (creatorId) {
      fetchData()
    }
  }, [creatorId, currentPage, limit])

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage)
    // Reset filters when changing pages
    // setSearchTerm('')
    // setMangoFilter('')
  }

  const handleSearch = () => {
    setCurrentPage(1) // Reset to first page when searching
    fetchData()
  }

  const handleDownload = async () => {
    if (isDownloading) return
    setIsDownloading(true)
    const usersResponse = await dashboardApi.getUsers({
      creator: creatorId,
      mango: mangoFilter.length > 0 ? mangoFilter : undefined,
      page: currentPage,
      limit: limit,
      search: searchTerm !== '' ? searchTerm : undefined,
      format: 'csv'
    })

    const flattenedUsers: User[] = [];

    usersResponse.map(user => {
      user.orders.map(order => {
        flattenedUsers.push({
          ...user,
          orders: [order]
        })
      })
    });
    
    // Create CSV content
    const headers = ['Name', 'Email', 'Country', 'Phone', 'Order Amount', 'Order Date', 'Mango Name', 'Mango Price', 'Mango Currency', 'Mango Recurring Type']
    const csvContent = [
      headers.join(','),
      ...flattenedUsers.map(user => [
        `"${user.fanName}"`,
        `"${user.fanEmail}"`,
        `"${user.fanCountry}"`,
        `"${user.fanPhone}"`,
        `"${user.orders[0].orderAmount}"`,
        `"${user.orders[0].orderDate}"`,
        `"${user.orders[0].mangoName}"`,
        `"${user.orders[0].mangoPrice}"`,
        `"${user.orders[0].mangoCurrency}"`,
        `"${user.orders[0].mangoRecurringType}"`,
        `"${user.orders[0].orderDate}"`
      ].join(','))  
    ].join('\n')

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `users_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setIsDownloading(false)
  }

  const handleMangoFilterChange = (mangoId: string) => {
    setMangoFilter(prev => {
      if (prev.includes(mangoId)) {
        return prev.filter(id => id !== mangoId)
      } else {
        return [...prev, mangoId]
      }
    })
  }

  const clearMangoFilter = () => {
    setMangoFilter([])
  }

  const handleUserClick = (user: User) => {
    setSelectedUser(user)
    setIsDrawerOpen(true)
  }

  const closeDrawer = () => {
    setIsDrawerOpen(false)
    setSelectedUser(null)
  }

  // Use metadata for pagination info
  const totalPages = Math.ceil(totalUsers / limit)

  // Since filtering is now handled by the API, we use the users directly
  const filteredUsers = users

  const getAvatarInitials = (name: string) => {
    return name.split(' ').map(word => word.charAt(0)).join('').toUpperCase().slice(0, 2)
  }

  const formatLastSeen = (user: User) => {
    // Use the most recent order date as "last seen"
    if (user.orders && user.orders.length > 0) {
      const latestOrder = user.orders.reduce((latest, order) => 
        new Date(order.orderDate) > new Date(latest.orderDate) ? order : latest
      )
      
      const date = new Date(latestOrder.orderDate)
      const now = new Date()
      const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
      
      if (diffInHours < 1) return 'Just now'
      if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`
      if (diffInHours < 168) return `${Math.floor(diffInHours / 24)} day${Math.floor(diffInHours / 24) > 1 ? 's' : ''} ago`
      return `${Math.floor(diffInHours / 168)} week${Math.floor(diffInHours / 168) > 1 ? 's' : ''} ago`
    }
    return 'Never'
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading users...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center py-8">
            <div className="text-red-600 mb-2">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <p className="text-red-600 font-medium">Error loading users</p>
            <p className="text-sm text-gray-600 mt-1">{error}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="space-y-6">

        {/* Search and Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Search & Filter Users
            </CardTitle>
            <CardDescription>
              Find users by name or email
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
            
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div className="w-full sm:w-72 lg:w-96">
                <div id="mango-filter-container" className="relative">
                  <div className="border border-input rounded-md p-2 min-h-[42px]">
                    {mangoFilter.length === 0 ? (
                      <span className="text-muted-foreground text-sm">Filter by mango</span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {mangoFilter.map((mangoId) => {
                          const mango = mangoes.find(m => m._id === mangoId)
                          return mango ? (
                            <span
                              key={mangoId}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-primary text-primary-foreground text-xs rounded-md cursor-pointer hover:bg-primary/80"
                              onClick={() => handleMangoFilterChange(mangoId)}
                            >
                              {mango.mangoName}
                              <span className="text-xs">×</span>
                            </span>
                          ) : null
                        })}
                        <span className="text-xs text-muted-foreground self-center">
                          ({mangoFilter.length} selected)
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                    <button
                      type="button"
                      onClick={() => setIsMangoDropdownOpen(!isMangoDropdownOpen)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Dropdown */}
                  <div className={`absolute z-10 w-full mt-1 bg-white border border-input rounded-md shadow-lg max-h-60 overflow-auto ${isMangoDropdownOpen ? 'block' : 'hidden'}`}>
                    <div className="p-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Select mangoes</span>
                        <button
                          type="button"
                          onClick={clearMangoFilter}
                          className="text-xs text-muted-foreground hover:text-foreground"
                        >
                          Clear all
                        </button>
                      </div>
                      {mangoes.map((mango) => (
                        <label
                          key={mango._id}
                          className="flex items-center gap-2 p-2 hover:bg-accent/50 rounded cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={mangoFilter.includes(mango._id)}
                            onChange={() => handleMangoFilterChange(mango._id)}
                            className="rounded"
                          />
                          <span className="text-sm">
                            {mango.mangoName} - ₹{mango.mangoPrice}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full sm:w-auto">
                  <div className="relative w-full sm:w-auto">
                    <div className="flex border border-input rounded-md overflow-hidden">
                      <Button
                        onClick={handleSearch}
                        className="rounded-none border-0 border-r border-input px-4 py-2 flex items-center"
                      >
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                      <Button
                        onClick={handleDownload}
                        // variant="outline"
                        className="rounded-none border-0 px-3 py-2"
                        title="Download CSV"
                        disabled={isDownloading}
                      >
                        {isDownloading ? (
                          <LoaderCircle className="h-4 w-4 animate-spin" />
                        ) : (
                          <Download className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <CardTitle>User List</CardTitle>
            <CardDescription>
              {filteredUsers.length} of {totalUsers} users found (Page {currentPage} of {totalPages})
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium">User</th>
                    <th className="text-left py-3 px-4 font-medium">Orders</th>
                    <th className="text-left py-3 px-4 font-medium">Total Spent</th>
                    <th className="text-left py-3 px-4 font-medium">Last Purchase</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-gray-500">
                        <div className="flex flex-col items-center">
                          <Search className="h-12 w-12 text-gray-300 mb-2" />
                          <p className="text-lg font-medium">No users found</p>
                          <p className="text-sm">Try adjusting your search or filters</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user) => (
                      <tr 
                        key={user._id} 
                        className="border-b hover:bg-accent/50 transition-colors cursor-pointer"
                        onClick={() => handleUserClick(user)}
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                              {user.fanProfilePic ? (
                                <img 
                                  src={user.fanProfilePic} 
                                  alt={user.fanName}
                                  className="w-10 h-10 rounded-full object-cover"
                                />
                              ) : (
                                getAvatarInitials(user.fanName)
                              )}
                            </div>
                            <div>
                              <div className="font-medium">{user.fanName}</div>
                              <div className="text-sm text-muted-foreground">{user.fanEmail}</div>
                              <div className="text-xs text-gray-500">{user.fanCountry}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {user.orderCount} order{user.orderCount !== 1 ? 's' : ''}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-medium text-green-600">
                            ₹{user.total.toLocaleString()}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-sm text-muted-foreground">
                          {formatLastSeen(user)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <div className="text-sm text-gray-700">
                  Showing {((currentPage - 1) * limit) + 1} to {Math.min(currentPage * limit, totalUsers)} of {totalUsers} users
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Previous
                  </Button>
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum
                      if (totalPages <= 5) {
                        pageNum = i + 1
                      } else if (currentPage <= 3) {
                        pageNum = i + 1
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i
                      } else {
                        pageNum = currentPage - 2 + i
                      }
                      
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => handlePageChange(pageNum)}
                          className="w-8 h-8 p-0"
                        >
                          {pageNum}
                        </Button>
                      )
                    })}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* User Details Drawer */}
      <UserDetailsDrawer
        user={selectedUser}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
      />
    </>
  )
}
