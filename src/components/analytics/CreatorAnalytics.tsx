import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CreatorEarning } from '@/services/api'

interface CreatorAnalyticsProps {
  earnings: CreatorEarning[]
  host: string
}

export function CreatorAnalytics({ earnings, host }: CreatorAnalyticsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Products & Earnings</CardTitle>
        <CardDescription>Detailed breakdown of creator's products and their performance</CardDescription>
      </CardHeader>
      <CardContent>
        {earnings.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <p className="text-lg font-medium text-gray-900">No products found</p>
            <p className="text-sm text-gray-500 mt-1">This creator hasn't added any products yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {earnings.map((earning) => (
              <div onClick={() => window.open(`https://${host}/web/checkout/${earning.mangoId}`, '_blank')} key={earning._id} className="border rounded-lg p-6 hover:bg-gray-50 transition-all duration-200 hover:shadow-md cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{earning.mangoName}</h3>
                    {earning.description && (
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                        {earning.description}
                      </p>
                    )}
                  </div>
                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      ₹{earning.total.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">
                      {earning.orderCount} order{earning.orderCount !== 1 ? 's' : ''}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                      <span>₹{earning.price.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                      <span className="capitalize">{earning.recurringType}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {earning.zeroCostMango && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                        Free Product
                      </span>
                    )}
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      earning.total > 0 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {earning.total > 0 ? 'Paid' : 'Free'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
