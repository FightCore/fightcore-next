import NextHead from 'next/head';
import { useRouter } from 'next/router';
import Script from 'next/script';
import { useEffect, useRef } from 'react';

const interactionEvents = ['pointermove', 'scroll', 'touchstart', 'keydown'] as const;

function trackPageview(): boolean {
  // @ts-ignore umami is defined globally by the tracking script.
  if (typeof umami === 'undefined') {
    return false;
  }
  // @ts-ignore
  umami.track();
  return true;
}

/**
 * Do not use automatic tracking so 0s visits from bots dont come through.
 * @param enabled if the tracking mechanism is enabled.
 * @returns a callback method.
 */
function useHumanPageviews(enabled: boolean): () => void {
  const router = useRouter();
  const hasInteracted = useRef(false);
  const pendingPageview = useRef(false);

  useEffect(() => {
    if (!enabled || navigator.webdriver) {
      return;
    }

    const onInteraction = () => {
      interactionEvents.forEach((event) => window.removeEventListener(event, onInteraction));
      hasInteracted.current = true;
      // The script loads lazily; if it isn't there yet, track once it loads.
      pendingPageview.current = !trackPageview();
    };

    const onRouteChange = () => {
      if (hasInteracted.current) {
        pendingPageview.current = !trackPageview();
      }
    };

    interactionEvents.forEach((event) => window.addEventListener(event, onInteraction, { passive: true }));
    router.events.on('routeChangeComplete', onRouteChange);

    return () => {
      interactionEvents.forEach((event) => window.removeEventListener(event, onInteraction));
      router.events.off('routeChangeComplete', onRouteChange);
    };
  }, [enabled, router.events]);

  return () => {
    if (pendingPageview.current) {
      pendingPageview.current = !trackPageview();
    }
  };
}

export const Head = () => {
  const onTrackerLoad = useHumanPageviews(!!process.env.DO_TRACKING);

  return (
    <>
      <NextHead>
        <meta
          key="viewport"
          content="viewport-fit=cover, width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=1"
          name="viewport"
        />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@Fightcoregg" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="FightCore" />
        <meta property="og:locale" content="en_US" />
        <link href="/favicon.ico" rel="icon" />
      </NextHead>
      {process.env.IS_BETA ? (
        <NextHead>
          <meta name="robots" content="noindex"></meta>
        </NextHead>
      ) : (
        <></>
      )}
      {process.env.DO_TRACKING ? (
        <Script
          strategy="lazyOnload"
          src="https://scripts.fightcore.gg/script.js"
          data-host-url="https://scripts.fightcore.gg"
          data-website-id="53802f8e-49ec-4242-b4dd-d553573906c4"
          data-auto-track="false"
          onLoad={onTrackerLoad}
        ></Script>
      ) : (
        <NextHead>
          <meta name="debug:tracking" content="no-tracking" />
        </NextHead>
      )}
    </>
  );
};
