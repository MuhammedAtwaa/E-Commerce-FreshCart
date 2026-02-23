export default function Story() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Our Story</h2>

          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              FreshCart was founded in 2020 by a group of entrepreneurs who
              believed that everyone deserves access to fresh, high-quality
              groceries. What started as a small operation in a single city has
              grown into a thriving platform serving millions of customers
              across the country.
            </p>

            <p>
              We understood that traditional grocery shopping was inconvenient
              and time-consuming. Long lines, limited selection, and the hassle
              of carrying heavy bags were barriers we wanted to eliminate. Our
              vision was simple: bring the finest fresh produce, organic
              products, and pantry staples directly to your home.
            </p>

            <p>
              Today, we partner with over 500 local and international suppliers
              to ensure you always have access to the freshest products. Our
              team works tirelessly to maintain the highest standards of quality
              and customer service. We've invested heavily in logistics and
              technology to make grocery shopping as convenient as possible.
            </p>

            <p className="text-primary-600 font-semibold">
              But our journey is just beginning. We're committed to expanding
              our reach, improving our services, and continuing to be your
              trusted partner for all your grocery needs.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              By The Numbers
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  5M+
                </div>
                <p className="text-gray-600">Active Customers</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  50M+
                </div>
                <p className="text-gray-600">Orders Delivered</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  500+
                </div>
                <p className="text-gray-600">Partner Suppliers</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary-600 mb-2">
                  24H
                </div>
                <p className="text-gray-600">Delivery Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
