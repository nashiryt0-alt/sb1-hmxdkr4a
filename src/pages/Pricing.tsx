import React from 'react'
import { ProductCard } from '../components/ProductCard'
import { getOneTimeProducts, getSubscriptionProducts } from '../stripe-config'

export function Pricing() {
  const oneTimeProducts = getOneTimeProducts()
  const subscriptionProducts = getSubscriptionProducts()

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select from our range of professional services and subscription plans
          </p>
        </div>

        {/* Subscription Plans */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Monthly Subscriptions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {subscriptionProducts.map((product) => (
              <ProductCard key={product.priceId} product={product} />
            ))}
          </div>
        </div>

        {/* One-time Services */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            One-Time Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {oneTimeProducts.map((product) => (
              <ProductCard key={product.priceId} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}