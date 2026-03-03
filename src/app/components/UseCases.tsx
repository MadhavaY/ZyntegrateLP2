import { ImageWithFallback } from './figma/ImageWithFallback';
import { Check } from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

const useCases = [
  {
    title: 'Legacy System Integration',
    description: 'Connect outdated databases and systems with modern cloud applications without extensive rewrites.',
    benefits: [
      'Bridge legacy and modern systems',
      'Preserve existing investments',
      'No complex migrations required',
    ],
  },
  {
    title: 'Multi-Cloud Orchestration',
    description: 'Seamlessly integrate services across AWS, Azure, Google Cloud, and other cloud providers.',
    benefits: [
      'Cross-platform data flow',
      'Unified management console',
      'Vendor-agnostic approach',
    ],
  },
  {
    title: 'Third-Party API Integration',
    description: 'Connect with any REST, SOAP, or GraphQL API to extend your business capabilities.',
    benefits: [
      'Pre-built connectors for popular APIs',
      'Custom connector development',
      'API versioning support',
    ],
  },
];

function UseCaseCard({ useCase, index }: { useCase: (typeof useCases)[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-start justify-center px-4 pt-24 lg:pt-28 pb-20"
    >
      <motion.article
        initial={{ opacity: 0, y: 80 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="sticky top-6 w-full max-w-5xl mx-auto"
        style={{ zIndex: index }}
      >
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center bg-white rounded-3xl shadow-xl shadow-blue-200/40 border border-blue-100/60 overflow-hidden">
          {/* Content */}
          <div
            className={`p-8 lg:p-12 space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
          >
            <h3 className="text-3xl lg:text-4xl font-bold text-blue-900">
              {useCase.title}
            </h3>
            <p className="text-lg text-blue-800 leading-relaxed">
              {useCase.description}
            </p>
            <ul className="space-y-4">
              {useCase.benefits.map((benefit, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="size-6 rounded-full bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center shadow-lg shadow-blue-400/30">
                      <Check className="size-4 text-white" strokeWidth={3} />
                    </div>
                  </div>
                  <span className="text-blue-800 text-lg">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className={`relative min-h-[280px] lg:min-h-[360px] ${index % 2 === 1 ? 'lg:order-1' : ''}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-200/20 to-blue-300/20 blur-2xl transform rotate-3" />
            <div className="relative h-full rounded-r-3xl lg:rounded-r-none overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1759752393975-7ca7b302fcc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvcmtmbG93JTIwYXV0b21hdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NzIxMzMzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt={useCase.title}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

export function UseCases() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="use-cases"
      className="relative bg-gradient-to-b from-white via-blue-50 to-white overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 size-[600px] bg-gradient-to-r from-blue-200/20 to-blue-300/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 pt-24 pb-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          className="text-center max-w-3xl mx-auto mb-16 px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold text-blue-900 mb-6">
            Built for Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-500">
              Use Case
            </span>
          </h2>
          <p className="text-xl text-blue-800">
            Whether you're bridging legacy databases, integrating with cloud apps,
            or connecting third-party APIs
          </p>
        </motion.div>

        {/* Stacking cards: each card lives in a full-viewport slot so it sticks and stacks */}
        <div className="relative">
          {useCases.map((useCase, index) => (
            <UseCaseCard key={index} useCase={useCase} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}