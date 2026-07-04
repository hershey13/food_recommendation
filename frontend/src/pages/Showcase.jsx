import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  ArrowRight, 
  Plus, 
  Trash2, 
  Heart, 
  AlertCircle,
  HelpCircle,
  TrendingUp,
  Cpu
} from 'lucide-react';

// Import UI components
import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import EmptyState from '../components/ui/EmptyState';

export default function Showcase() {
  // Input states
  const [searchValue, setSearchValue] = useState('');
  const [prefixValue, setPrefixValue] = useState('');
  const [errorValue, setErrorValue] = useState('invalid_format');
  
  // Loading states for buttons/etc
  const [isBtnLoading, setIsBtnLoading] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [emptyStateActionLoading, setEmptyStateActionLoading] = useState(false);

  // Trigger button loading simulated delay
  const triggerBtnLoading = () => {
    setIsBtnLoading(true);
    setTimeout(() => setIsBtnLoading(false), 2000);
  };

  const triggerEmptyStateLoading = () => {
    setEmptyStateActionLoading(true);
    setTimeout(() => setEmptyStateActionLoading(false), 2000);
  };

  return (
    <Container className="py-12 md:py-20">
      
      {/* Platform Architecture & Hero Header */}
      <div className="mb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold mb-4">
          <Cpu className="h-3.5 w-3.5" />
          <span>Hybrid Recommendation Engine</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-neutral-900 mb-4 max-w-2xl leading-none">
          Design System &amp; <span className="text-primary">UI Foundation</span>
        </h1>
        <p className="text-lg text-neutral-500 max-w-xl leading-relaxed font-medium">
          A premium, high-fidelity UI kit custom-built for Epicure.AI. Inspired by Stripe, Linear, and Vercel. Engineered with React 19, Tailwind CSS v4, and Framer Motion.
        </p>
      </div>

      {/* Grid Layout of Component Modules */}
      <div className="space-y-16">
        
        {/* SECTION 1: BUTTONS & ACCENTS */}
        <section className="space-y-6">
          <div className="border-b border-neutral-200/50 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-neutral-900">Interactive Buttons</h2>
            <p className="text-sm text-neutral-500">Supports micro-interactions, spring animations, custom loads, and disabled styles.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Primary Action Buttons */}
            <Card className="space-y-4" isHoverable={false}>
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">Accent Variants</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary (Emerald)</Button>
                <Button variant="secondary">Secondary (Teal)</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost Link</Button>
              </div>
            </Card>

            {/* Interaction States */}
            <Card className="space-y-4" isHoverable={false}>
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">Dynamic &amp; State Handlers</h3>
              <div className="flex flex-wrap items-center gap-3">
                <Button 
                  variant="primary" 
                  isLoading={isBtnLoading} 
                  onClick={triggerBtnLoading}
                >
                  Click to Load
                </Button>
                <Button variant="primary" isDisabled>
                  Disabled
                </Button>
                <Button variant="outline" size="sm">
                  Small Button
                </Button>
                <Button variant="secondary" size="lg" className="gap-2">
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </div>
        </section>

        {/* SECTION 2: CARD LAYOUTS & HOVER PHYSICS */}
        <section className="space-y-6">
          <div className="border-b border-neutral-200/50 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-neutral-900">Premium Cards</h2>
            <p className="text-sm text-neutral-500">16px border-radius structure, custom hover-lift translations, and soft drop shadows.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="space-y-4">
              <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/50">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-neutral-900">Collaborative Filtering</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Aggregates preference matrices from high-trust user clusters to predict food affinity scores.
              </p>
              <div className="pt-2 flex items-center text-xs font-semibold text-primary gap-1 group cursor-pointer">
                <span>Explore algorithm details</span>
                <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100/50">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-neutral-900">Content-Based Vectoring</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Extracts taste profile dimensions and ingredient metrics from restaurant menus using NLP embeddings.
              </p>
              <div className="pt-2 flex items-center text-xs font-semibold text-secondary gap-1 group cursor-pointer">
                <span>View NLP pipelines</span>
                <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="h-10 w-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100/50">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-neutral-900">Hyper-Personalized Profile</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Dynamically blends contextual feedback filters to build your unique mathematical food taste index.
              </p>
              <div className="pt-2 flex items-center text-xs font-semibold text-neutral-800 gap-1 group cursor-pointer">
                <span>Adjust dimensions</span>
                <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          </div>
        </section>

        {/* SECTION 3: INPUT ELEMENTS */}
        <section className="space-y-6">
          <div className="border-b border-neutral-200/50 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-neutral-900">Input Components</h2>
            <p className="text-sm text-neutral-500">Accessible form elements with custom focus shadows, icons, and error message layouts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="space-y-4" isHoverable={false}>
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">Search Layout</h3>
              <Input 
                placeholder="Find restaurants..." 
                icon={Search}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <p className="text-xs text-neutral-400">Renders standard search icon helper inside the focus border container.</p>
            </Card>

            <Card className="space-y-4" isHoverable={false}>
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">Prefix &amp; Suffix</h3>
              <Input 
                placeholder="recommender-node" 
                prefix="https://" 
                suffix=".ai"
                value={prefixValue}
                onChange={(e) => setPrefixValue(e.target.value)}
              />
              <p className="text-xs text-neutral-400">Ideal for API configuration panels, URL links, or custom measures.</p>
            </Card>

            <Card className="space-y-4" isHoverable={false}>
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">States &amp; Validation</h3>
              <Input 
                id="validation-demo"
                placeholder="Disabled input" 
                disabled 
              />
              <Input 
                id="error-demo"
                placeholder="Invalid parameters" 
                error={errorValue ? "Please specify a valid floating point weight value" : undefined}
                value={errorValue}
                onChange={(e) => setErrorValue(e.target.value)}
              />
            </Card>
          </div>
        </section>

        {/* SECTION 4: BADGES & PILL LABELS */}
        <section className="space-y-6">
          <div className="border-b border-neutral-200/50 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-neutral-900">Badges &amp; Labels</h2>
            <p className="text-sm text-neutral-500">Used for classifications, model weights, scoring, and metadata tags.</p>
          </div>

          <Card className="space-y-6" isHoverable={false}>
            <div>
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider mb-3">Medium (Standard) Badges</h3>
              <div className="flex flex-wrap gap-2.5">
                <Badge variant="primary">Primary Emerald</Badge>
                <Badge variant="secondary">Secondary Teal</Badge>
                <Badge variant="neutral">Neutral Gray</Badge>
                <Badge variant="accent">Accent Cyan</Badge>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider mb-3">Small (Micro Pill) Badges</h3>
              <div className="flex flex-wrap gap-2.5">
                <Badge size="sm" variant="primary">98.5% MATCH</Badge>
                <Badge size="sm" variant="secondary">VEGAN EMBEDDING</Badge>
                <Badge size="sm" variant="neutral">OUTLIER</Badge>
                <Badge size="sm" variant="accent">HYBRID WEIGHT: 0.8</Badge>
              </div>
            </div>
          </Card>
        </section>

        {/* SECTION 5: LOADING SKELETONS */}
        <section className="space-y-6">
          <div className="border-b border-neutral-200/50 pb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-neutral-900">Skeleton Loaders</h2>
              <p className="text-sm text-neutral-500">Subtle pulse skeleton animations matching our custom card layouts.</p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setShowSkeleton(!showSkeleton)}
            >
              Toggle Skeleton Form
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showSkeleton ? (
              <>
                <LoadingSkeleton variant="card" />
                <LoadingSkeleton variant="card" />
                <LoadingSkeleton variant="card" />
              </>
            ) : (
              <>
                <Card className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-neutral-100 flex items-center justify-center font-bold text-xs text-neutral-600">
                      JD
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-neutral-900">John Doe</h4>
                      <p className="text-xs text-neutral-400">Chief Taste Officer</p>
                    </div>
                  </div>
                  <p className="text-sm text-neutral-500 leading-relaxed">
                    "The neural filtering accurately isolates matching ambient profiles without recommending generic franchises."
                  </p>
                  <div className="h-28 w-full rounded-xl bg-neutral-50 border border-neutral-200/50 flex items-center justify-center text-xs text-neutral-400 font-semibold">
                    Interactive Grid Render
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <Button variant="outline" size="sm">Edit profile</Button>
                    <span className="text-xs text-neutral-400 font-medium">Joined Jul 2026</span>
                  </div>
                </Card>

                <Card className="space-y-4">
                  <h3 className="text-base font-bold text-neutral-900">Text Lines Skeleton</h3>
                  <div className="space-y-2">
                    <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">Example paragraph skeleton (3 lines):</p>
                    <LoadingSkeleton variant="text" lines={3} />
                  </div>
                  <div className="pt-4 space-y-2">
                    <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">Single line placeholder:</p>
                    <LoadingSkeleton variant="text" />
                  </div>
                </Card>

                <Card className="space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-neutral-900 mb-2">Avatar &amp; Button Skeletons</h3>
                    <div className="flex items-center gap-4 py-2">
                      <LoadingSkeleton variant="avatar" className="h-12 w-12" />
                      <div className="space-y-1.5 flex-grow">
                        <LoadingSkeleton variant="text" className="w-1/2" />
                        <LoadingSkeleton variant="text" className="w-1/3" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-neutral-400 font-bold uppercase">Image Block Skeleton:</p>
                    <LoadingSkeleton variant="image" className="h-24 w-full" />
                  </div>
                </Card>
              </>
            )}
          </div>
        </section>

        {/* SECTION 6: EMPTY STATES */}
        <section className="space-y-6">
          <div className="border-b border-neutral-200/50 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-neutral-900">Empty State Components</h2>
            <p className="text-sm text-neutral-500">Polished fallback containers featuring illustration nodes and custom CTA integrations.</p>
          </div>

          <EmptyState 
            icon={AlertCircle}
            title="Recommendation Pipeline Offline"
            description="The ML node has not received a vector profile signature yet. Start your personalization questionnaire to build your node profile."
            actionLabel="Initialize Vector Profile"
            onActionClick={triggerEmptyStateLoading}
            isLoading={emptyStateActionLoading}
          />
        </section>

      </div>
    </Container>
  );
}
