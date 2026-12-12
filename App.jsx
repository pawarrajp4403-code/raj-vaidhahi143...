import React, { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { DEFAULT_WEDDING_CONFIG } from './weddingConfig';
import { LoadingCurtain } from './LoadingCurtain';
import { FloatingPetals } from './FloatingPetals';
import { OpeningEnvelope } from './OpeningEnvelope';
import { Navbar } from './Navbar';
import { HeroSection } from './HeroSection';
import { CouplePortraits } from './CouplePortraits';
import { StoryTimeline } from './StoryTimeline';
import { CountdownTimer } from './CountdownTimer';
import { CeremoniesSection } from './CeremoniesSection';
import { VenueSection } from './VenueSection';
import { InvitationMessage } from './InvitationMessage';
import { FamilyDetails } from './FamilyDetails';
import { PhotoGallery } from './PhotoGallery';
import { ThankYouSection } from './ThankYouSection';
import { FloatingControls } from './FloatingControls';
import { PdfInvitationSheet } from './PdfInvitationSheet';
import { StudioEditorModal } from './StudioEditorModal';
import { musicEngine } from './indianMusicEngine';

export default function App() {
  const [config, setConfig] = useState(DEFAULT_WEDDING_CONFIG);
  const [isLoading, setIsLoading] = useState(true);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [studioState, setStudioState] = useState({ open: false, tab: 'general' });

  const isGuestView = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('guest') === '1';
  }, []);

  useEffect(() => {
    document.title = `${config.couple.groomName} & ${config.couple.brideName} | Royal Wedding Invitation — Two Souls, One Beautiful Journey`;
  }, [config.couple.groomName, config.couple.brideName]);

  useEffect(() => {
    let active = true;

    async function loadSavedConfig() {
      try {
        const res = await fetch('/api/wedding-config');
        if (res.ok) {
          const data = await res.json();
          if (active && data?.hasOverrides && data?.config) {
            setConfig({
              ...DEFAULT_WEDDING_CONFIG,
              ...data.config,
              couple: { ...DEFAULT_WEDDING_CONFIG.couple, ...(data.config.couple || {}) },
              portraits: { ...DEFAULT_WEDDING_CONFIG.portraits, ...(data.config.portraits || {}) },
              story: { ...DEFAULT_WEDDING_CONFIG.story, ...(data.config.story || {}) },
              venue: { ...DEFAULT_WEDDING_CONFIG.venue, ...(data.config.venue || {}) },
              families: { ...DEFAULT_WEDDING_CONFIG.families, ...(data.config.families || {}) },
              closing: { ...DEFAULT_WEDDING_CONFIG.closing, ...(data.config.closing || {}) },
            });
          }
        }
      } catch {
        // Silently keep default editable placeholders if backend isn't running
      }
    }

    loadSavedConfig();
    const timer = window.setTimeout(() => {
      if (active) setIsLoading(false);
    }, 700);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  // Lock page scroll behind the royal envelope until opened
  useEffect(() => {
    if (!envelopeOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [envelopeOpened]);

  const openStudio = (tab = 'general') => {
    setStudioState({ open: true, tab });
  };

  const handleStartMusic = async () => {
    try {
      await musicEngine.play(config.music?.customAudioUrl);
      setMusicOn(true);
      return true;
    } catch {
      setMusicOn(false);
      return false;
    }
  };

  const handleToggleMusic = async () => {
    if (musicOn) {
      musicEngine.pause();
      setMusicOn(false);
      return true;
    }
    return handleStartMusic();
  };

  useEffect(() => {
    return () => {
      musicEngine.pause();
    };
  }, []);

  const handleSaveConfig = async (nextConfig) => {
    setConfig(nextConfig);
    const res = await fetch('/api/wedding-config', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ config: nextConfig }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      throw new Error(
        data?.error ||
          `Preview updated locally, but server returned HTTP ${res.status} (ensure Web Service backend is active).`
      );
    }
  };

  const handleResetConfig = async () => {
    setConfig(DEFAULT_WEDDING_CONFIG);
    const res = await fetch('/api/wedding-config', { method: 'DELETE' });
    if (!res.ok) {
      throw new Error('Reset locally, but could not clear saved config on backend.');
    }
    return DEFAULT_WEDDING_CONFIG;
  };

  return (
    <MotionConfig reducedMotion="user">
      <LoadingCurtain isVisible={isLoading} monogram={config.couple.monogram} />

      {!envelopeOpened && (
        <OpeningEnvelope
          couple={config.couple}
          onBeforeOpen={() => {
            if (config.music?.autoStartOnEnvelopeOpen !== false) {
              handleStartMusic();
            }
          }}
          onOpened={() => setEnvelopeOpened(true)}
        />
      )}

      <div aria-hidden={!envelopeOpened}>
        {envelopeOpened && <FloatingPetals intensity="normal" />}

        {envelopeOpened && (
          <Navbar
            couple={config.couple}
            isGuestView={isGuestView}
            onOpenStudio={() => openStudio('general')}
          />
        )}

        <main>
          <HeroSection couple={config.couple} />
          <CouplePortraits
            couple={config.couple}
            portraits={config.portraits}
            isGuestView={isGuestView}
            onOpenStudio={openStudio}
          />
          <StoryTimeline
            couple={config.couple}
            story={config.story}
            isGuestView={isGuestView}
            onOpenStudio={openStudio}
          />
          <CountdownTimer
            couple={config.couple}
            isGuestView={isGuestView}
            onOpenStudio={openStudio}
          />
          <CeremoniesSection
            ceremonies={config.ceremonies}
            isGuestView={isGuestView}
            onOpenStudio={openStudio}
          />
          <VenueSection
            couple={config.couple}
            venue={config.venue}
            isGuestView={isGuestView}
            onOpenStudio={openStudio}
          />
          <InvitationMessage invitationMessage={config.invitationMessage} />
          <FamilyDetails
            families={config.families}
            isGuestView={isGuestView}
            onOpenStudio={openStudio}
          />
          <PhotoGallery gallery={config.gallery} />
        </main>

        <ThankYouSection
          closing={config.closing}
          isGuestView={isGuestView}
          onOpenStudio={openStudio}
        />

        {envelopeOpened && (
          <FloatingControls
            couple={config.couple}
            musicConfig={config.music}
            musicOn={musicOn}
            onToggleMusic={handleToggleMusic}
          />
        )}

        <PdfInvitationSheet config={config} />

        {!isGuestView && (
          <StudioEditorModal
            isOpen={studioState.open}
            initialTab={studioState.tab}
            config={config}
            onClose={() => setStudioState((prev) => ({ ...prev, open: false }))}
            onSaveConfig={handleSaveConfig}
            onResetConfig={handleResetConfig}
          />
        )}
      </div>
    </MotionConfig>
  );
}
