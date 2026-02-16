import React from 'react';
import { ArrowRight, CheckCircle, TrendingUp, Clock, MapPin, Star } from 'lucide-react';

interface HeroProps {
    onNavigate: (page: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
    return (
        <section className="relative min-h-[90vh] flex items-center bg-light dark:bg-dark overflow-hidden pt-20 lg:pt-0">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-brand-primary/10 via-brand-deep/5 to-transparent rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/4"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-blue-500/5 to-transparent rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/4"></div>

            <div className="section-container relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left Column: Content */}
                    <div className="text-center lg:text-left space-y-8 fade-in-up">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary border border-brand-primary/20 backdrop-blur-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
                            </span>
                            <span className="text-sm font-semibold tracking-wide uppercase">Engineered for Stability</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-light-primary dark:text-dark-primary">
                            Engineering Team Infrastructure for <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-deep">
                                long-term offshore stability
                            </span>
                        </h1>
                        <p className="text-lg md:text-xl text-light-secondary dark:text-dark-secondary leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            We build and operate dedicated engineering teams in Pakistan, turning offshore hiring into a durable, long-term asset rather than a recurring risk.
                        </p>

                        <p className="text-base text-light-muted dark:text-dark-muted font-medium max-w-xl mx-auto lg:mx-0">
                            You own the product and delivery. We own team health, retention, and continuity.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <button
                                onClick={() => onNavigate('contact')}
                                className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 group"
                            >
                                See if our managed model fits
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => onNavigate('our-model')}
                                className="btn-secondary w-full sm:w-auto"
                            >
                                Our Models
                            </button>
                        </div>

                        <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 text-sm text-light-muted dark:text-dark-muted">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-brand-primary" />
                                <span>Top 1% Talent</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-brand-primary" />
                                <span>Zero Admin Load</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visual Composition */}
                    <div className="relative hidden lg:block h-[600px]">
                        {/* Main Card */}
                        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[500px] bg-white dark:bg-dark-secondary rounded-2xl shadow-2xl border border-light-subtle dark:border-dark-subtle overflow-hidden float">
                            {/* Card Header */}
                            <div className="p-6 border-b border-light-subtle dark:border-dark-subtle bg-light-secondary/50 dark:bg-dark/50">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-lg dark:text-white">Your Dedicated Team</h3>
                                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-medium flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                        Active
                                    </span>
                                </div>
                                <div className="flex -space-x-3">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className={`w-10 h-10 rounded-full border-2 border-white dark:border-dark-secondary flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-xs font-bold z-${i}0`}>
                                            <span className="text-gray-500 dark:text-gray-400">Dev</span>
                                        </div>
                                    ))}
                                    <div className="w-10 h-10 rounded-full border-2 border-white dark:border-dark-secondary flex items-center justify-center bg-brand-primary text-white text-xs font-bold z-40">
                                        +4
                                    </div>
                                </div>
                            </div>

                            {/* Card Body Components */}
                            <div className="p-6 space-y-6">
                                {/* Stat Item */}
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-light-secondary dark:bg-dark/50 border border-light-subtle dark:border-dark-subtle hover:border-brand-primary/50 transition-colors cursor-default">
                                    <div className="p-3 rounded-lg bg-blue-500/10 text-blue-500">
                                        <TrendingUp size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm text-light-secondary dark:text-dark-secondary">Retention Rate</h4>
                                        <p className="text-2xl font-bold dark:text-white">98.5%</p>
                                        <p className="text-xs text-green-500 flex items-center gap-1">
                                            <TrendingUp size={12} /> +4.2% vs Industry
                                        </p>
                                    </div>
                                </div>

                                {/* Stat Item */}
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-light-secondary dark:bg-dark/50 border border-light-subtle dark:border-dark-subtle hover:border-brand-primary/50 transition-colors cursor-default">
                                    <div className="p-3 rounded-lg bg-purple-500/10 text-purple-500">
                                        <Clock size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-sm text-light-secondary dark:text-dark-secondary">Time Zone Overlap</h4>
                                        <p className="text-2xl font-bold dark:text-white">5-8 Hrs</p>
                                        <p className="text-xs text-light-muted dark:text-dark-muted">
                                            Seamless collaboration
                                        </p>
                                    </div>
                                </div>

                                {/* Hiring Pipeline Visual */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-xs text-light-muted dark:text-dark-muted">
                                        <span>Sourcing</span>
                                        <span>Interview</span>
                                        <span>Hired</span>
                                    </div>
                                    <div className="h-2 bg-light-secondary dark:bg-dark rounded-full overflow-hidden">
                                        <div className="h-full w-full bg-gradient-to-r from-blue-500 via-brand-primary to-green-500 rounded-full animate-pulse"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating Element 1: Map Pin */}
                        <div className="absolute top-20 -left-12 p-4 bg-white dark:bg-dark-card rounded-xl shadow-xl border border-light-subtle dark:border-dark-subtle animate-bounce-slow" style={{ animationDelay: '1s' }}>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-red-500/10 text-red-500 rounded-lg">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-light-secondary dark:text-dark-secondary">Hub</p>
                                    <p className="text-sm font-bold dark:text-white">Islamabad, PK</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating Element 2: Star Rating */}
                        <div className="absolute bottom-72 -right-16 p-4 bg-white dark:bg-dark-card rounded-xl shadow-xl border border-light-subtle dark:border-dark-subtle animate-bounce-slow">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded-lg">
                                    <Star size={20} fill="currentColor" />
                                </div>
                                <div>
                                    <p className="text-xs text-light-secondary dark:text-dark-secondary">Client Satisfaction</p>
                                    <p className="text-sm font-bold dark:text-white">5.0 / 5.0</p>
                                </div>
                            </div>
                        </div>

                        {/* Background Decorative Blob for Composition */}
                        {/* Background Decorative Blob for Composition */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] rounded-[40px] overflow-hidden -z-20 rotate-6 opacity-80 dark:opacity-80">
                            <img src="/islamabad.jpg" alt="Islamabad" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[600px] border border-blue-500/20 rounded-[40px] -z-10 -rotate-3"></div>

                    </div>
                </div>
            </div>
        </section>
    );
};
