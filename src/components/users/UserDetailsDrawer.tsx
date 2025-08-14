import { useEffect } from 'react'
import { X, Mail, Phone, MapPin, Package, CreditCard, Clock } from 'lucide-react'
import { User } from '@/services/api'

interface UserDetailsDrawerProps {
  user: User | null
  isOpen: boolean
  onClose: () => void
}

export function UserDetailsDrawer({ user, isOpen, onClose }: UserDetailsDrawerProps) {
  // Manage body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('drawer-open')
    } else {
      document.body.classList.remove('drawer-open')
    }

    // Cleanup function to remove class when component unmounts
    return () => {
      document.body.classList.remove('drawer-open')
    }
  }, [isOpen])

  if (!user) return null

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getAvatarInitials = (name: string) => {
    return name.split(' ').map(word => word.charAt(0)).join('').toUpperCase().slice(0, 2)
  }

  const getOrderStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`drawer-backdrop bg-black transition-all duration-300 ease-in-out ${
          isOpen ? 'bg-opacity-50 opacity-100' : 'bg-opacity-0 opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div 
        className={`user-drawer bg-white shadow-2xl ${isOpen ? 'open' : ''}`}
      >
        {/* Header */}
        <div className="drawer-header flex items-center justify-between p-6 border-b border-gray-200 bg-white">
          <h2 className="text-xl font-semibold text-gray-900">User Details</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="drawer-content">
          {/* User Profile Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                {user.fanProfilePic ? (
                  <img 
                    src={user.fanProfilePic} 
                    alt={user.fanName}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                ) : (
                  getAvatarInitials(user.fanName)
                )}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{user.fanName}</h3>
                <p className="text-sm text-gray-500">User ID: {user._id.slice(-8)}</p>
              </div>
            </div>

            {/* User Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-emerald-600">{user.orderCount}</div>
                <div className="text-sm text-gray-600">Total Orders</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-600">₹{user.total.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Total Spent</div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{user.fanEmail}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">+{user.fanPhone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-600">{user.fanCountry}</span>
              </div>
            </div>
          </div>

          {/* Orders Section */}
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Package className="h-5 w-5 mr-2 text-emerald-600" />
              Order History ({user.orders.length})
            </h3>
            
            {user.orders.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Package className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>No orders found</p>
              </div>
            ) : (
              <div className="space-y-4 mb-8">
                {user.orders.map((order) => (
                  <div key={order.orderId} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    {/* Order Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-900">
                          Order #{order.orderId.slice(-8)}
                        </span>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getOrderStatusColor(order.orderStatus)}`}>
                          {order.orderStatus}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500">
                        {formatDate(order.orderDate)}
                      </span>
                    </div>

                    {/* Product Details */}
                    <div className="mb-3">
                      <h4 className="font-medium text-gray-900 mb-1">{order.mangoName}</h4>
                      <p className="text-sm text-gray-600 line-clamp-2">{order.mangoDescription}</p>
                    </div>

                    {/* Order Details */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <CreditCard className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600">
                          ₹{order.orderAmount.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {order.mangoRecurringType}
                        </span>
                      </div>
                    </div>

                    {/* Special Indicators */}
                    {order.mangoZeroCostMango && (
                      <div className="mt-3 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Free Product
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
