"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  portalId?: string;
  formId?: string;
};

export default function HubSpotForm(props: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  const portalId =
    props.portalId || process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || "";
  const formId =
    props.formId || process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID || "";

  useEffect(() => {
    if (!portalId || !formId || !containerRef.current) return;

    // If script already present, just create form
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src^="https://js.hsforms.net/forms/embed/v2.js"]'
    );

    function createForm() {
      // @ts-ignore – hsforms injected globally
      if (window.hbspt?.forms?.create) {
        // Clear any previous form instance
        containerRef.current!.innerHTML = "";
        // @ts-ignore
        window.hbspt.forms.create({
          region: "na1",
          portalId,
          formId,
          target: containerRef.current,
        });
        setLoaded(true);
      }
    }

    if (existing) {
      createForm();
      return;
    }

    const s = document.createElement("script");
    s.src = "https://js.hsforms.net/forms/embed/v2.js";
    s.async = true;
    s.onload = createForm;
    s.onerror = () => setLoaded(false);
    document.body.appendChild(s);

    return () => {
      // no special cleanup required – container cleared on re-render
    };
  }, [portalId, formId]);

  return (
    <>
      {!portalId || !formId ? (
        <div className="text-sm text-red-600">
          Missing HubSpot IDs. Set <code>NEXT_PUBLIC_HUBSPOT_PORTAL_ID</code> and{" "}
          <code>NEXT_PUBLIC_HUBSPOT_FORM_ID</code>.
        </div>
      ) : (
        <div>
          {/* Skeleton while loading */}
          {!loaded && (
            <div className="animate-pulse space-y-3 mb-4">
              <div className="h-9 rounded-lg bg-slate-200/70" />
              <div className="h-9 rounded-lg bg-slate-200/70" />
              <div className="h-24 rounded-lg bg-slate-200/70" />
              <div className="h-10 w-40 rounded-lg bg-slate-300/70" />
            </div>
          )}
          <div ref={containerRef} className="hs-form" />
          {/* NoScript + fallback */}
          <noscript>
            <p>
              JavaScript is required to load this form. Email{" "}
              <a href="mailto:hello@skyquesttechnologies.com">
                hello@skyquesttechnologies.com
              </a>
              .
            </p>
          </noscript>
        </div>
      )}
    </>
  );
}
