"use client"

const features = [
  {
    title: "Authentic Craftsmanship",
    description:
      "Every piece is handwoven and embroidered by master artisans with decades of experience in traditional techniques.",
    icon: "🎨",
  },
  {
    title: "Premium Materials",
    description:
      "We source the finest silks, cottons, and gold threads from trusted suppliers across India and internationally.",
    icon: "✨",
  },
  {
    title: "Custom Designs",
    description:
      "Create your perfect piece with our bespoke customization service tailored to your preferences and requirements.",
    icon: "💎",
  },
  {
    title: "Heritage Preservation",
    description:
      "Every purchase supports traditional artisans and helps preserve centuries-old Rajasthani weaving traditions.",
    icon: "👑",
  },
]

export default function WhyChooseSafa() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">WHY CHOOSE SAFA HOUSE</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Excellence in Every Detail</h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-background p-8 border border-border hover:border-accent transition-colors">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
