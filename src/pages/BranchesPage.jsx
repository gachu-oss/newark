import React, { useState, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  MapPin,
  Clock,
  Phone,
  Navigation,
  Building2,
  ExternalLink,
  LocateFixed,
  ArrowRight,
  Globe,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { BRANCHES, COMPANY_INFO } from '../data/siteData';
import { formatBranchName, calculateDistanceKm } from '../utils/branchHelpers';
import PageHero from '../components/ui/PageHero';
import KenyaDottedBackgroundMap from '../components/branches/KenyaDottedBackgroundMap';

const REGION_CONFIG = [
  {
    name: 'Nairobi & Metropolitan',
    shortName: 'Nairobi & Metro',
    dotColor: 'bg-primary-500',
  },
  {
    name: 'Nyanza & Western',
    shortName: 'Nyanza & Western',
    dotColor: 'bg-secondary-500',
  },
  {
    name: 'Rift Valley',
    shortName: 'Rift Valley',
    dotColor: 'bg-emerald-600',
  },
  {
    name: 'Central & Eastern',
    shortName: 'Central & Eastern',
    dotColor: 'bg-sky-600',
  },
];

const REGION_DOT_MAP = Object.fromEntries(
  REGION_CONFIG.map((r) => [r.name, r.dotColor])
);

const REGION_SHORT_MAP = Object.fromEntries(
  REGION_CONFIG.map((r) => [r.name, r.shortName])
);

export default function BranchesPage() {
  const [searchParams] = useSearchParams();

  const initialBranch = useMemo(() => {
    const qBranch = searchParams.get('branch');
    if (qBranch) {
      const match = BRANCHES.find(
        (b) =>
          b.name.toLowerCase().includes(qBranch.toLowerCase()) ||
          b.id.toString() === qBranch
      );
      if (match) return match;
    }
    return null;
  }, [searchParams]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(initialBranch);
  const [nearestBranchInfo, setNearestBranchInfo] = useState(null);
  const [geoStatus, setGeoStatus] = useState('');

  const mapSectionRef = useRef(null);
  const directoryRef = useRef(null);

  const hqBranch = useMemo(() => BRANCHES.find((b) => b.isHQ) || BRANCHES[0], []);

  const regionCounts = useMemo(() => {
    const counts = {};
    for (const b of BRANCHES) {
      counts[b.region] = (counts[b.region] || 0) + 1;
    }
    return counts;
  }, []);

  // Karen HQ first, remaining branches sorted A–Z for clean scanning
  const sortedBranches = useMemo(() => {
    return [...BRANCHES].sort((a, b) => {
      if (a.isHQ) return -1;
      if (b.isHQ) return 1;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedBranches.filter((b) => {
      const matchesRegion = selectedRegion === 'All Regions' || b.region === selectedRegion;
      const matchesSearch =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        b.region.toLowerCase().includes(q);
      return matchesRegion && matchesSearch;
    });
  }, [sortedBranches, searchQuery, selectedRegion]);

  const selectedDistanceFromHq = useMemo(() => {
    if (!selectedBranch || selectedBranch.isHQ) return 0;
    return Math.round(
      calculateDistanceKm(hqBranch.lat, hqBranch.lng, selectedBranch.lat, selectedBranch.lng)
    );
  }, [selectedBranch, hqBranch]);

  const scrollToMap = () => {
    mapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToDirectory = () => {
    directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectBranch = (branch, shouldScroll = true) => {
    setSelectedBranch(branch);
    if (shouldScroll) {
      scrollToMap();
    }
  };

  const handleSelectRegionFromEditorial = (regionName) => {
    setSelectedRegion(regionName);
    setSelectedBranch(null);
    scrollToDirectory();
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedRegion('All Regions');
    setSelectedBranch(null);
  };

  const handleFindNearest = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation is not supported by your browser.');
      return;
    }
    setGeoStatus('Locating your nearest branch...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let closest = BRANCHES[0];
        let minDist = Infinity;
        for (const b of BRANCHES) {
          const dist = calculateDistanceKm(latitude, longitude, b.lat, b.lng);
          if (dist < minDist) {
            minDist = dist;
            closest = b;
          }
        }
        setNearestBranchInfo({ branch: closest, distanceKm: minDist.toFixed(1) });
        setSelectedBranch(closest);
        setGeoStatus('');
        scrollToMap();
      },
      () => {
        setGeoStatus('Unable to determine location. Please search your town below.');
      }
    );
  };

  const mapUrl = selectedBranch
    ? `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${selectedBranch.lat},${selectedBranch.lng}!6i16`
    : `https://www.google.com/maps/d/embed?mid=1GAq4S6TQCXNa9DmBWCmBddXT-QYDLJ4&ehbc=2E312F`;

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title="Find a Branch Near You Across"
        highlight="Kenya"
        description="With 55+ locations in commercial hubs, market centers, and county headquarters, our loan officers are always within reach."
        breadcrumb={[{ label: 'Branches' }]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleFindNearest}
            className="btn-gold !px-6 !py-3 text-sm"
          >
            <LocateFixed className="w-4 h-4" />
            <span>Locate Closest Branch</span>
          </button>
          <button
            type="button"
            onClick={scrollToDirectory}
            className="btn-outline-white !px-6 !py-3 text-sm"
          >
            <span>Browse All {BRANCHES.length} Branches</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </PageHero>

      {/* 2. Editorial Footprint Overview with Dotted Kenya Backdrop */}
      <section className="relative overflow-hidden bg-white py-20 md:py-28 border-b border-slate-200/80">
        <div className="container-custom relative">
          {/* Dotted Kenya Silhouette pushed upward to fit cleanly inside the section behind the copy */}
          <div className="pointer-events-none absolute -top-12 md:-top-24 md:-bottom-24 right-[-12%] sm:right-[-4%] md:right-4 lg:right-10 xl:right-14 flex items-start md:items-center justify-end z-0">
            <KenyaDottedBackgroundMap
              hoveredRegion={hoveredRegion}
              className="w-[360px] sm:w-[480px] md:w-auto md:h-full"
            />
          </div>

          <div className="relative z-10">
            {/* Upper Header & Regional Hubs Strip */}
            <div className="max-w-3xl">
              <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                Where We Operate
              </div>
              <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-[1.1] tracking-tight text-primary-500">
                Built for entrepreneurs across every corner of Kenya.
              </h2>
              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                One trusted credit partner, 55+ branches across four major economic corridors —
                bringing face-to-face verification and flexible repayments straight to your market.
              </p>

              {/* Clean Regional Hubs Row */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                {REGION_CONFIG.map((reg) => {
                  const count = regionCounts[reg.name] || 0;
                  const isActive = hoveredRegion === reg.name || selectedRegion === reg.name;
                  return (
                    <button
                      key={reg.name}
                      type="button"
                      onMouseEnter={() => setHoveredRegion(reg.name)}
                      onMouseLeave={() => setHoveredRegion(null)}
                      onClick={() => handleSelectRegionFromEditorial(reg.name)}
                      className="group inline-flex items-center gap-2.5 whitespace-nowrap text-left transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none"
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-extrabold transition-all duration-200 ${
                          isActive
                            ? 'bg-primary-500 border-primary-500 text-secondary-400 shadow-soft'
                            : 'bg-slate-50 border-slate-200 text-primary-500 group-hover:border-primary-300 group-hover:bg-primary-50'
                        }`}
                      >
                        {count}
                      </span>
                      <span className="text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                        {reg.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 max-w-2xl text-sm text-slate-600 leading-relaxed">
                <strong className="font-bold text-slate-900">
                  Anchored by Karen Head Office (Newark Towers).
                </strong>{' '}
                Every regional office operates on unified transparent terms and 24–48 hour
                turnaround, Monday through Saturday.
              </p>
            </div>

            {/* Editorial Hairline Divider */}
            <div className="my-10 md:my-12 border-t border-slate-200/80" />

            {/* Two Clean Editorial Paragraphs Below Divider */}
            <div className="max-w-4xl space-y-5 text-[15px] leading-relaxed text-slate-600">
              <p>
                Serving micro, small, and medium businesses across Kenya means understanding local
                trading rhythms — from bustling metropolitan markets in Karen, Dagoretti, Kinoo,
                Wangige, Ruai, Thika, and Kitengela to thriving regional commercial hubs in Kisumu,
                Eldoret, Nyeri, Embu, Kericho, Kakamega, Bungoma, and Busia. Rather than
                centralizing lending decisions far from your shop, our relationship officers work
                directly inside your town so business visits, document verification, and support
                happen in person.
              </p>
              <p>
                Newark Frontiers operates all {BRANCHES.length} locations under one consistent
                service promise. Whether you make unlimited small daily M-Pesa repayments on an
                Imarisha Loan, manage predictable weekly instalments with Dumisha, or unlock working
                capital up to Ksh 1,000,000 with Stawika, every branch delivers dignified borrowing,
                practical financial literacy, and direct support — with our 55+ offices serving as
                a starting point for continued nationwide growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Street Map & Symmetrical 55+ Branches Showcase */}
      <section
        id="branch-explorer"
        ref={mapSectionRef}
        className="py-14 md:py-20 scroll-mt-24"
      >
        <div className="container-custom space-y-8">
          {/* Search & Region Filter Toolbar */}
          <div className="card p-5 sm:p-6 border border-slate-200/80 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
              <div className="relative flex-1 md:max-w-lg">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search town, building, or county (e.g. Karen, Kisumu, Thika, Eldoret)..."
                  className="field !pl-11"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleFindNearest}
                  className="btn-primary !py-2.5 !px-4 text-xs font-bold"
                >
                  <LocateFixed className="w-4 h-4 text-secondary-400" />
                  <span>Locate Closest Branch</span>
                </button>
                {(selectedBranch || selectedRegion !== 'All Regions' || searchQuery) && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="btn-ghost !py-2.5 !px-4 text-xs font-bold"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Show All {BRANCHES.length}</span>
                  </button>
                )}
              </div>
            </div>

            {geoStatus && (
              <p className="text-xs text-amber-700 font-medium">{geoStatus}</p>
            )}

            {nearestBranchInfo && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
                <div className="flex items-start gap-3">
                  <Navigation className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-extrabold text-emerald-950">
                      Closest to You: {formatBranchName(nearestBranchInfo.branch.name)} (~
                      {nearestBranchInfo.distanceKm} km away)
                    </div>
                    <div className="text-xs text-emerald-800">
                      {nearestBranchInfo.branch.address}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectBranch(nearestBranchInfo.branch, false)}
                    className="btn-primary !py-1.5 !px-3.5 text-xs font-bold"
                  >
                    <span>Pinpoint on Street Map</span>
                  </button>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${nearestBranchInfo.branch.lat},${nearestBranchInfo.branch.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost !py-1.5 !px-3.5 text-xs font-bold text-emerald-800"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

            {/* Region Filter Pills with Live Counts */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedRegion('All Regions')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedRegion === 'All Regions'
                    ? 'bg-primary-500 text-secondary-400 shadow-soft'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Regions ({BRANCHES.length})
              </button>
              {REGION_CONFIG.map((reg) => (
                <button
                  key={reg.name}
                  type="button"
                  onClick={() => setSelectedRegion(reg.name)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    selectedRegion === reg.name
                      ? 'bg-primary-500 text-secondary-400 shadow-soft'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {reg.name} ({regionCounts[reg.name] || 0})
                </button>
              ))}
            </div>
          </div>

          {/* Unified Full-Width Street Map Card */}
          <div className="card overflow-hidden bg-white border border-slate-200/80 shadow-lift">
            {/* Integrated Selected Branch / HQ Details Header */}
            <div className="p-5 sm:p-7 border-b border-slate-100 bg-white">
              {selectedBranch ? (
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="space-y-2.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary-50 text-primary-600">
                        {selectedBranch.region}
                      </span>
                      {selectedBranch.isHQ ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-secondary-400 text-primary-900">
                          Central Head Office
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1">
                          <Compass className="w-3.5 h-3.5 text-secondary-600" />
                          <span>~{selectedDistanceFromHq} km from Karen HQ</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500">
                      {formatBranchName(selectedBranch.name)}
                      {!selectedBranch.isHQ && ' Branch'}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-secondary-600 flex-shrink-0" />
                        <span>{selectedBranch.address}</span>
                      </span>
                      <a
                        href={`tel:${(selectedBranch.phone || COMPANY_INFO.contact.phone).replace(
                          /\s+/g,
                          ''
                        )}`}
                        className="inline-flex items-center gap-1.5 font-bold text-primary-600 hover:text-secondary-600"
                      >
                        <Phone className="w-4 h-4 text-secondary-600 flex-shrink-0" />
                        <span>{selectedBranch.phone || COMPANY_INFO.contact.phone}</span>
                      </a>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-secondary-600 flex-shrink-0" />
                        <span>{selectedBranch.hours}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        selectedBranch.name + ' ' + selectedBranch.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !py-2.5 !px-5 text-xs font-bold"
                    >
                      <Navigation className="w-3.5 h-3.5 text-secondary-400" />
                      <span>Directions</span>
                    </a>
                    <Link
                      to="/products/imarisha"
                      className="btn-ghost !py-2.5 !px-4 text-xs font-bold"
                    >
                      <span>Apply Online</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedBranch(null)}
                      className="btn-ghost !py-2.5 !px-4 text-xs font-bold"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>All {BRANCHES.length} Pins</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="space-y-1.5 min-w-0">
                    <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-secondary-600">
                      <Globe className="w-3.5 h-3.5" />
                      <span>Interactive Google Street Map</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-primary-500">
                      All {BRANCHES.length} Newark Frontiers Branches Across Kenya
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Head Office: {hqBranch.address} · Hotline:{' '}
                      <a
                        href={`tel:${COMPANY_INFO.contact.phone.replace(/\s+/g, '')}`}
                        className="font-bold text-primary-600 hover:underline"
                      >
                        {COMPANY_INFO.contact.phone}
                      </a>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleSelectBranch(hqBranch, false)}
                      className="btn-primary !py-2.5 !px-5 text-xs font-bold"
                    >
                      <MapPin className="w-3.5 h-3.5 text-secondary-400" />
                      <span>Pinpoint Karen HQ</span>
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${hqBranch.lat},${hqBranch.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost !py-2.5 !px-4 text-xs font-bold"
                    >
                      <span>HQ Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Full-Width Embedded Street Map */}
            <div className="relative w-full h-[430px] sm:h-[490px] bg-slate-100 overflow-hidden">
              <iframe
                key={selectedBranch ? selectedBranch.id : 'all-branches'}
                title={
                  selectedBranch
                    ? `${selectedBranch.name} Branch Location`
                    : 'Newark Frontiers All Branches Map'
                }
                src={mapUrl}
                width="100%"
                height="100%"
                className={
                  selectedBranch
                    ? 'border-0 w-full h-full'
                    : 'border-0 absolute left-0 -top-[76px] w-full h-[calc(100%+76px)]'
                }
                loading="lazy"
              />
            </div>
          </div>

          {/* Complete Symmetrical 55+ Branches Directory Grid */}
          <div id="branches-directory" ref={directoryRef} className="pt-4 space-y-6 scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-secondary-600">
                  Complete Directory
                </span>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-primary-500">
                  {selectedRegion === 'All Regions'
                    ? `All ${BRANCHES.length} Locations Nationwide`
                    : `${selectedRegion} (${filteredBranches.length})`}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Showing {filteredBranches.length} of {BRANCHES.length} branches · Select any card
                  to locate it on the street map above.
                </p>
              </div>

              {filteredBranches.length > 0 && (
                <span className="chip font-bold text-primary-600 self-start sm:self-auto">
                  <Building2 className="w-3.5 h-3.5 text-secondary-600" />
                  <span>Open Mon–Fri 8AM–5:30PM · Sat 8AM–12:30PM</span>
                </span>
              )}
            </div>

            {filteredBranches.length === 0 ? (
              <div className="card p-12 text-center bg-white border border-slate-200/80 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <Search className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display text-lg font-extrabold text-slate-900">
                    No branches matched &ldquo;{searchQuery}&rdquo;
                  </h4>
                  <p className="text-sm text-slate-500 mt-1">
                    Try searching a nearby town or reset filters to view all {BRANCHES.length}{' '}
                    branches.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="btn-primary !py-2.5 !px-5 text-xs font-bold"
                >
                  Show All {BRANCHES.length} Branches
                </button>
              </div>
            ) : (
              /* 56 = 14x4 exact rows on desktop, 28x2 exact rows on tablet — zero hanging gaps */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {filteredBranches.map((branch) => (
                  <BranchCard
                    key={branch.id}
                    branch={branch}
                    isSelected={selectedBranch?.id === branch.id}
                    onSelect={() => handleSelectBranch(branch, true)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA Banner */}
      <section className="py-16 md:py-20 bg-mesh-navy text-white relative overflow-hidden">
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Ready to Grow With{' '}
            <span className="text-gradient-gold">Newark Frontiers?</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Walk into any of our {BRANCHES.length} locations across Kenya or submit your loan
            application online in minutes.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/products/imarisha" className="btn-gold !px-8 !py-3.5 text-sm w-full sm:w-auto">
              <span>Apply for a Loan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contacts" className="btn-outline-white !px-8 !py-3.5 text-sm w-full sm:w-auto">
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function BranchCard({ branch, isSelected, onSelect }) {
  const displayName = formatBranchName(branch.name);
  const dotColor = REGION_DOT_MAP[branch.region] || 'bg-primary-500';
  const regionLabel = REGION_SHORT_MAP[branch.region] || branch.region;

  return (
    <div
      className={`card p-4 flex flex-col justify-between h-full transition-all duration-200 ${
        isSelected
          ? 'ring-2 ring-secondary-400 border-secondary-400 bg-secondary-50/40 shadow-soft'
          : 'hover:-translate-y-0.5 hover:shadow-soft hover:border-slate-300/80'
      }`}
    >
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 mb-1">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dotColor}`} />
              <span className="truncate">{regionLabel}</span>
            </div>
            <h5 className="font-display font-extrabold text-primary-500 text-sm sm:text-[15px] leading-snug">
              {displayName}
            </h5>
          </div>

          {branch.isHQ && (
            <span className="px-2 py-0.5 rounded-full bg-secondary-400 text-primary-900 text-[10px] font-extrabold uppercase tracking-wide shrink-0">
              HQ
            </span>
          )}
        </div>

        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{branch.address}</p>
      </div>

      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={onSelect}
          className="inline-flex items-center gap-1 font-bold text-primary-600 hover:text-secondary-600 transition-colors cursor-pointer"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>{isSelected ? 'Pinpointed' : 'View on Map'}</span>
        </button>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${branch.lat},${branch.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-primary-600 transition-colors"
          title={`Directions to ${displayName}`}
        >
          <span>Directions</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
