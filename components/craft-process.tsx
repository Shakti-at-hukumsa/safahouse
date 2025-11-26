"use client"

const steps = [
  {
    number: "01",
    title: "Selection",
    description: "Carefully curated premium fabrics and materials selected for quality and authenticity.",
  },
  {
    number: "02",
    title: "Design",
    description: "Master artisans sketch intricate patterns based on traditional Rajasthani designs.",
  },
  {
    number: "03",
    title: "Weaving",
    description: "Expert weavers handcraft each piece on traditional looms with precision.",
  },
  {
    number: "04",
    title: "Embroidery",
    description: "Delicate embroidery work embellishes each piece with gold and traditional threads.",
  },
  {
    number: "05",
    title: "Finishing",
    description: "Quality control and final touches ensure perfection in every creation.",
  },
  {
    number: "06",
    title: "Delivery",
    description: "Carefully packaged and delivered to celebrate your special moments.",
  },
]

export default function CraftProcess() {
  return (
    <section className="py-20 bg-background" style={{ backgroundImage: 'url("/bg4.png")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent font-serif text-lg tracking-widest mb-4">OUR PROCESS</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">From Dream to Reality</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg mt-4">
            Experience the meticulous journey of creating your perfect Safa House masterpiece.
          </p>
        </div>

        {/* Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Number */}
              <div className="text-6xl font-serif font-bold text-accent/20 mb-4">{step.number}</div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-bold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/4 -right-4 w-8 h-0.5 bg-accent/30"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
