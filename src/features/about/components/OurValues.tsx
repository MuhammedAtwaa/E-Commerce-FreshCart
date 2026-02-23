import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faTruck,
  faShield,
  faStar,
} from "@fortawesome/free-solid-svg-icons";

export default function OurValues() {
  const values = [
    {
      icon: faLeaf,
      title: "Fresh & Natural",
      description:
        "We source only the freshest, most natural products from trusted local and international suppliers.",
    },
    {
      icon: faTruck,
      title: "Fast Delivery",
      description:
        "Same-day delivery available in select areas. We ensure your groceries arrive fresh and on time.",
    },
    {
      icon: faShield,
      title: "Quality Assured",
      description:
        "Every product is carefully inspected for quality. Your satisfaction is our top priority.",
    },
    {
      icon: faStar,
      title: "Best Prices",
      description:
        "We offer competitive prices without compromising on quality. Get the best value for your money.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            These core values guide every decision we make and every customer
            interaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-8 text-center hover:shadow-lg hover:bg-white transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <FontAwesomeIcon
                  icon={value.icon}
                  className="text-primary-600 text-2xl"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
