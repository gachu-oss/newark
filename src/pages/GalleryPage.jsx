import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Eye, X, ChevronLeft, ChevronRight, Quote, Image as ImageIcon, Award, CheckCircle2 } from 'lucide-react';
import { GALLERY_MEDIA, SUCCESS_STORIES } from '../data/siteData';
import PageHero from '../components/ui/PageHero';

const MEDIA_CATEGORIES = ['All', 'Team & Branches', 'Entrepreneurs', 'Community Impact'];

export default function GalleryPage() {
  const { tab } = useParams();
  const navigate = useNavigate();
  const activeTab = tab === 'success-stories' ? 'success-stories' : 'all-media';

  const [mediaCategory, setMediaCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeTab, mediaCategory]);

  const filteredMedia =
    mediaCategory === 'All'
      ? GALLERY_MEDIA
      : GALLERY_MEDIA.filter((item) => item.category === mediaCategory);

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      {/* 1. Page Hero */}
      <PageHero
        title={activeTab === 'success-stories' ? 'Customer Success' : 'Newark Media'}
        highlight={activeTab === 'success-stories' ? 'Stories' : 'Gallery'}
        description={
          activeTab === 'success-stories'
            ? 'Real-life journeys of entrepreneurs empowered by Newark Frontiers tailored business loans across Kenya.'
            : 'Explore photos from our nationwide branches, community field operations, and thriving MSME clients.'
        }
        breadcrumb={[
          { label: 'Gallery', to: '/gallery/all-media' },
          { label: activeTab === 'success-stories' ? 'Success Stories' : 'All Media' },
        ]}
      />

      {/* 2. Main Gallery Content */}
      <section className="py-14 md:py-20">
        <div className="container-custom">
          {/* Top Switcher Segmented Control */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex p-1.5 rounded-2xl bg-white shadow-soft border border-slate-200">
              <button
                type="button"
                onClick={() => navigate('/gallery/all-media')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold transition-all duration-300 ${
                  activeTab === 'all-media'
                    ? 'bg-primary-500 text-secondary-400 shadow-soft'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>All Media ({GALLERY_MEDIA.length})</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/gallery/success-stories')}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-extrabold transition-all duration-300 ${
                  activeTab === 'success-stories'
                    ? 'bg-primary-500 text-secondary-400 shadow-soft'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Success Stories ({SUCCESS_STORIES.length})</span>
              </button>
            </div>
          </div>

          {activeTab === 'all-media' ? (
            <>
              {/* Category Pills */}
              <div className="flex flex-wrap justify-center gap-2 mb-10">
                {MEDIA_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMediaCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      mediaCategory === cat
                        ? 'bg-secondary-400 text-primary-900 shadow-soft'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Photos Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {filteredMedia.map((item, idx) => (
                  <div
                    key={item.id}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative overflow-hidden rounded-3xl shadow-soft bg-white cursor-pointer transition-all duration-500 hover:shadow-lift hover:-translate-y-1 border border-slate-200/80"
                  >
                    <div className="relative w-full aspect-[4/3] overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-primary-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 text-center">
                        <span className="w-10 h-10 rounded-full bg-secondary-400 text-primary-900 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300 mb-2">
                          <Eye className="w-5 h-5" />
                        </span>
                        <span className="text-white text-xs font-bold">{item.alt}</span>
                        <span className="text-secondary-300 text-[10px] mt-0.5">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* Success Stories Cards Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SUCCESS_STORIES.map((story) => (
                <div
                  key={story.id}
                  className="group card card-hover overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={story.image}
                        alt={`${story.name} - ${story.industry}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-secondary-600 shadow-md">
                        <Quote className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="p-7">
                      <span className="inline-block px-3 py-1 rounded-full bg-secondary-50 text-secondary-800 text-xs font-bold mb-3">
                        {story.industry}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900 mb-3">{story.name}</h3>
                      <p className="text-slate-600 leading-relaxed text-sm">
                        "{story.description}"
                      </p>
                    </div>
                  </div>

                  <div className="px-7 pb-7 pt-2 flex items-center gap-2 text-xs font-bold text-emerald-600 border-t border-slate-100">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Empowered by Newark Frontiers</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredMedia[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 bg-primary-900/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close preview"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + filteredMedia.length) % filteredMedia.length
              );
            }}
            className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl max-h-[85vh] flex flex-col items-center animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredMedia[lightboxIndex].src}
              alt={filteredMedia[lightboxIndex].alt}
              className="max-h-[75vh] w-auto object-contain rounded-2xl shadow-2xl border border-white/10"
            />
            <div className="mt-4 text-center text-white">
              <div className="font-bold text-base">{filteredMedia[lightboxIndex].alt}</div>
              <div className="text-xs text-secondary-400">
                {filteredMedia[lightboxIndex].category} • Image {lightboxIndex + 1} of{' '}
                {filteredMedia.length}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % filteredMedia.length);
            }}
            className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
