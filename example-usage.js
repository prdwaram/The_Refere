import { TradeoffAnalyzer } from './src/index.js';

const analyzer = new TradeoffAnalyzer();

console.log('\n=== Example 1: Comparing Databases ===\n');

const postgres = {
  name: 'PostgreSQL',
  performance: 8,
  cost: 9, // Open source, free
  easeOfUse: 7,
  scalability: 7,
  ecosystem: 9,
  documentation: 8
};

const mongodb = {
  name: 'MongoDB',
  performance: 8,
  cost: 7, // Atlas pricing
  easeOfUse: 9,
  scalability: 9,
  ecosystem: 8,
  documentation: 8
};

const dbResult = analyzer.compareApis(postgres, mongodb);
console.log(dbResult.formatted);

console.log('\n=== Example 2: Comparing Hosting Options ===\n');

const vercel = {
  name: 'Vercel',
  pricingModel: 'Free tier + usage',
  estimatedCost: '$0-100/month',
  costPredictability: 'High',
  freeTier: 'Generous',
  features: ['Edge functions', 'Auto-scaling', 'Preview deployments', 'Analytics'],
  latency: 'Very low (edge network)',
  availability: '99.99%',
  ecosystem: 'Next.js optimized',
  customization: 'Medium',
  vendorLockIn: 'Medium',
  managementOverhead: 'Very low',
  scores: {
    cost: 8,
    performance: 9,
    ease_of_use: 10,
    scalability: 9,
    support: 7
  }
};

const aws = {
  name: 'AWS (EC2 + Load Balancer)',
  pricingModel: 'Pay for resources',
  estimatedCost: '$50-500/month',
  costPredictability: 'Medium',
  freeTier: 'Limited (12 months)',
  features: ['Full control', 'Custom configs', 'VPC', 'Multiple services'],
  latency: 'Low (regional)',
  availability: '99.99%',
  ecosystem: 'Complete AWS suite',
  customization: 'Very high',
  vendorLockIn: 'High',
  managementOverhead: 'High',
  scores: {
    cost: 6,
    performance: 8,
    ease_of_use: 5,
    scalability: 10,
    support: 9
  }
};

const hostingResult = analyzer.compareCloudServices(vercel, aws, { budget: 'moderate' });
console.log(hostingResult.formatted);

console.log('\n=== Example 3: Comparing Backend Frameworks ===\n');

const express = {
  name: 'Express.js',
  teamFamiliarity: 9,
  learningCurve: 'Very gentle - minimal abstractions',
  bestFor: 'APIs, microservices, flexible architectures',
  initialSpeed: 'Very fast',
  longTermSpeed: 'Medium',
  maintenance: 'Requires discipline - minimal structure',
  talentPool: 'Huge',
  community: 'Massive and mature',
  projectFitScore: 8,
  speedScore: 9,
  maintenanceScore: 6,
  talentScore: 10,
  communityScore: 10
};

const nestjs = {
  name: 'NestJS',
  teamFamiliarity: 6,
  learningCurve: 'Steeper - Angular-like architecture',
  bestFor: 'Enterprise apps, complex domains, microservices',
  initialSpeed: 'Medium',
  longTermSpeed: 'Very fast',
  maintenance: 'Excellent - opinionated structure',
  talentPool: 'Growing rapidly',
  community: 'Strong and active',
  projectFitScore: 9,
  speedScore: 7,
  maintenanceScore: 10,
  talentScore: 7,
  communityScore: 8
};

const frameworkResult = analyzer.compareTechStacks(express, nestjs);
console.log(frameworkResult.formatted);
