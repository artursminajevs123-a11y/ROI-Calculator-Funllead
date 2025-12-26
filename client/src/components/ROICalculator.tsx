import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Design Philosophy: Modern Minimalist with Data Emphasis
 * - Clean three-column layout (Inputs | Calculations | Results)
 * - #00A3FF blue as powerful accent against neutral tones
 * - Real-time calculation updates as users type
 * - Large, bold typography for key metrics with smooth transitions
 * - Professional and trustworthy aesthetic for business decisions
 */

interface CalculatorState {
  offerPrice: number;
  closeRate: number;
  avgMonths: number;
  videoImpressions: number;
  contentToCallPerformance: number;
  planMultiplier: number;
}

interface CalculatedMetrics {
  monthlyMeetings: number;
  monthlyDealsClosed: number;
  customerAcquisitionCost: number;
  newMonthlyRevenue: number;
  newLTVAdded: number;
  roi: number;
}

// TOTAL_INVESTMENT will be dynamically calculated based on selected plan price

const CONTENT_TO_CALL_OPTIONS = [
  { label: 'Excellent (1/50)', value: 0.02 },
  { label: 'Very Good (1/100)', value: 0.01 },
  { label: 'Good (1/150)', value: 0.00667 },
  { label: 'Average (1/250)', value: 0.004 },
  { label: 'Poor (1/500)', value: 0.002 },
  { label: 'Awful (1/1000)', value: 0.001 },
];

const PLAN_OPTIONS = [
  { label: 'Launch - 4 Videos + Funnels', multiplier: 1.5, price: 3000, features: ['4 Videos', 'Funnels'] },
  { label: 'Content Lab - 8 Videos + Funnels + Sales Assets', multiplier: 2.0, price: 6000, features: ['8 Videos', 'Funnels', 'Sales Assets'] },
  { label: 'Dominance - 12 Videos + Funnels + Sales Assets + Retargeting Ads', multiplier: 3.5, price: 15000, features: ['12 Videos', 'Funnels', 'Sales Assets', 'Retargeting Ads'] },
];

export default function ROICalculator() {
  const [state, setState] = useState<CalculatorState>({
    offerPrice: 2033,
    closeRate: 30,
    avgMonths: 3,
    videoImpressions: 2000,
    contentToCallPerformance: 0.01,
    planMultiplier: 1.5,
  });

  const [metrics, setMetrics] = useState<CalculatedMetrics>({
    monthlyMeetings: 0,
    monthlyDealsClosed: 0,
    customerAcquisitionCost: 0,
    newMonthlyRevenue: 0,
    newLTVAdded: 0,
    roi: 0,
  });

  const selectedPlan = PLAN_OPTIONS.find(p => p.multiplier === state.planMultiplier);

  // Calculate metrics whenever state changes
  useEffect(() => {
    const selectedPlan = PLAN_OPTIONS.find(p => p.multiplier === state.planMultiplier);
    const monthlyMeetings = Math.round(
      state.videoImpressions * state.contentToCallPerformance * state.planMultiplier
    );
    const monthlyDealsClosed = Math.round(monthlyMeetings * (state.closeRate / 100));
    const newMonthlyRevenue = monthlyDealsClosed * state.offerPrice;
    const newLTVAdded = monthlyDealsClosed * state.offerPrice * state.avgMonths;
    const totalInvestment = selectedPlan?.price || 0;
    const customerAcquisitionCost = monthlyDealsClosed > 0 ? totalInvestment / monthlyDealsClosed : 0;
    const roi = totalInvestment > 0 ? (newLTVAdded - totalInvestment) / totalInvestment : 0;

    setMetrics({
      monthlyMeetings,
      monthlyDealsClosed,
      customerAcquisitionCost: Math.round(customerAcquisitionCost),
      newMonthlyRevenue,
      newLTVAdded,
      roi,
    });
  }, [state]);

  const handleInputChange = (key: keyof CalculatorState, value: number) => {
    setState(prev => ({ ...prev, [key]: value }));
  };

  const handleSelectChange = (key: keyof CalculatorState, value: number) => {
    setState(prev => ({ ...prev, [key]: value }));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatROI = (value: number) => {
    return value.toFixed(2);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Funllead ROI Calculator
          </h1>
          <p className="text-lg text-muted-foreground">
            Calculate your potential return on investment with our content strategy
          </p>
        </div>

        {/* Main Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Input Parameters */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg shadow-sm border border-border p-8 h-full flex flex-col">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  Content Parameters
                </h2>
              </div>

              <div className="flex flex-col justify-between flex-grow space-y-8">
                {/* Plan Selection */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Plan Selection
                  </label>
                  <div className="relative">
                    <select
                      value={state.planMultiplier}
                      onChange={(e) => {
                        const plan = PLAN_OPTIONS.find(p => p.multiplier === parseFloat(e.target.value));
                        if (plan) handleSelectChange('planMultiplier', plan.multiplier);
                      }}
                      className="w-full appearance-none bg-secondary border border-border rounded-md px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                    >
                      {PLAN_OPTIONS.map(plan => (
                        <option key={plan.multiplier} value={plan.multiplier}>
                          {plan.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>

                  {/* Features Included */}
                  {PLAN_OPTIONS.find(p => p.multiplier === state.planMultiplier)?.features && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {PLAN_OPTIONS.find(p => p.multiplier === state.planMultiplier)?.features.map((feature, idx) => (
                        <div key={idx} className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                          ✓ {feature}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Offer Price */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Your Offer Price
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground font-medium">
                      $
                    </span>
                    <input
                      type="number"
                      value={state.offerPrice}
                      onChange={(e) => handleInputChange('offerPrice', parseFloat(e.target.value) || 0)}
                      className="w-full bg-secondary border border-border rounded-md pl-8 pr-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                    />
                  </div>
                </div>

                {/* Close Rate */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Close Rate
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={state.closeRate}
                      onChange={(e) => handleInputChange('closeRate', parseFloat(e.target.value) || 0)}
                      className="w-full bg-secondary border border-border rounded-md px-4 py-2.5 pr-8 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                    />
                    <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-foreground font-medium">
                      %
                    </span>
                  </div>
                </div>

                {/* Average Months */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Average No. of Months Client Stays
                  </label>
                  <input
                    type="number"
                    value={state.avgMonths}
                    onChange={(e) => handleInputChange('avgMonths', parseFloat(e.target.value) || 0)}
                    className="w-full bg-secondary border border-border rounded-md px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                  />
                </div>

                {/* Content to Call Performance */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Content to Call Performance
                  </label>
                  <div className="relative">
                    <select
                      value={state.contentToCallPerformance}
                      onChange={(e) => handleSelectChange('contentToCallPerformance', parseFloat(e.target.value))}
                      className="w-full appearance-none bg-secondary border border-border rounded-md px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                    >
                      {CONTENT_TO_CALL_OPTIONS.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>

                {/* Monthly Video Impressions */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Monthly Video Impressions
                  </label>
                  <input
                    type="number"
                    value={state.videoImpressions}
                    onChange={(e) => handleInputChange('videoImpressions', parseFloat(e.target.value) || 0)}
                    className="w-full bg-secondary border border-border rounded-md px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Middle Column: CAC Calculator */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg shadow-sm border border-border p-8 h-full flex flex-col" >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  CAC Calculator
                </h2>
              </div>

              <div className="flex flex-col justify-between flex-grow space-y-8">
                {/* Monthly Meetings */}
                <div>
                  <p className="text-base text-muted-foreground mb-3">Monthly Meetings</p>
                  <p className="text-5xl font-bold text-foreground number-transition" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {formatNumber(metrics.monthlyMeetings)}
                  </p>
                </div>

                {/* Monthly Deals Closed */}
                <div>
                  <p className="text-base text-muted-foreground mb-3">Monthly Deals Closed</p>
                  <p className="text-5xl font-bold text-foreground number-transition" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {formatNumber(metrics.monthlyDealsClosed)}
                  </p>
                </div>

                {/* CAC */}
                <div>
                  <p className="text-base text-muted-foreground mb-3">Customer Acquisition Cost</p>
                  <p className="text-5xl font-bold text-primary number-transition" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {formatCurrency(metrics.customerAcquisitionCost)}
                  </p>
                </div>

                {/* New Monthly Revenue */}
                <div>
                  <p className="text-base text-muted-foreground mb-3">New Monthly Revenue</p>
                  <p className="text-5xl font-bold text-primary number-transition" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {formatCurrency(metrics.newMonthlyRevenue)}
                  </p>
                </div>

                {/* New LTV Added */}
                <div>
                  <p className="text-base text-muted-foreground mb-3">New LTV Added</p>
                  <p className="text-5xl font-bold text-primary number-transition" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {formatCurrency(metrics.newLTVAdded)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: ROI Results */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg shadow-sm border border-border p-8 h-full flex flex-col" >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-1 h-6 bg-primary rounded-full"></div>
                <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  ROI Results
                </h2>
              </div>

              <div className="flex flex-col justify-between flex-grow space-y-6">
                {/* ROI Display */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
                  <p className="text-lg text-blue-700 font-medium mb-2">Return on Investment</p>
                  <p className="text-6xl font-bold text-primary number-transition" style={{ fontFamily: "'Poppins', sans-serif" }}>
                    {formatROI(metrics.roi)}x
                  </p>
                </div>

                {/* Detailed Calculations */}
                <div className="bg-secondary rounded-lg p-6 flex-grow flex flex-col">
                  <h3 className="text-base font-semibold text-foreground mb-3">Detailed Calculations</h3>
         <div className="space-y-2 text-sm text-muted-foreground flex-grow">          <div>
                      <p className="font-medium text-foreground mb-1 text-sm">Monthly Meetings:</p>
                      <p className="text-sm">
                        {formatNumber(state.videoImpressions)} impressions × {state.contentToCallPerformance} CTR × {state.planMultiplier}x funnel multiplier = {formatNumber(metrics.monthlyMeetings)}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1 text-sm">Monthly Deals Closed:</p>
                      <p className="text-sm">
                        {formatNumber(metrics.monthlyMeetings)} meetings × {state.closeRate}% = {formatNumber(metrics.monthlyDealsClosed)}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1 text-sm">New Monthly Revenue:</p>
                      <p className="text-sm">
                        {formatNumber(metrics.monthlyDealsClosed)} deals × {formatCurrency(state.offerPrice)} = {formatCurrency(metrics.newMonthlyRevenue)}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1 text-sm">New LTV Added:</p>
                      <p className="text-sm">
                        {formatNumber(metrics.monthlyDealsClosed)} deals × {formatCurrency(state.offerPrice)} × {state.avgMonths} months = {formatCurrency(metrics.newLTVAdded)}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1 text-sm">ROI:</p>
                      <p className="text-sm">
                        ({formatCurrency(metrics.newLTVAdded)} - {formatCurrency(selectedPlan?.price || 0)}) / {formatCurrency(selectedPlan?.price || 0)} = {formatROI(metrics.roi)}x
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1 text-sm">Total Investment:</p>
                      <p className="text-sm">
                        {formatCurrency(selectedPlan?.price || 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
