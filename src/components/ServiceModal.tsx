import { useEffect, useRef } from 'react';
import { ArrowRight, CheckCircle2, ShieldAlert, X } from 'lucide-react';
import type { ServiceDivision } from '../data/companyProfile';

interface ServiceModalProps {
  division: ServiceDivision | null;
  onClose: () => void;
  onRequestQuoteForService: (divisionTitle: string) => void;
}

export function ServiceModal({
  division,
  onClose,
  onRequestQuoteForService,
}: ServiceModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (division && !dialog.open) {
      dialog.showModal();
    } else if (!division && dialog.open) {
      dialog.close();
    }
  }, [division]);

  // Progressive enhancement fallback for browsers without native closedby="any" (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if ('closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="service-modal-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="hetmas-dialog w-[calc(100%-2rem)] max-w-3xl rounded-2xl bg-[#F8F9FA] text-[#101D2C] p-0 shadow-[0_32px_72px_-16px_rgba(6,13,22,0.7)] border border-[#D4E1EE]"
    >
      {division && (
        <div className="hetmas-dialog-inner flex flex-col">
          <div className="hetmas-hazard-bar h-1.5 w-full shrink-0" aria-hidden="true" />

          <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#DCE6F0] flex items-start justify-between gap-4 bg-white">
            <div>
              <span className="font-mono-num inline-block text-xs font-semibold uppercase tracking-wider text-[#1F4E79] bg-[#E8F1FA] px-2.5 py-1 rounded-md">
                Division {division.code}
              </span>
              <h1
                id="service-modal-title"
                className="mt-2 font-display font-bold text-xl sm:text-2xl text-[#101D2C] tracking-[-0.02em]"
              >
                {division.title}
              </h1>
            </div>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close service details"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-[#EFF4FA] hover:bg-[#DCE7F3] text-[#101D2C] shrink-0 focus:outline focus:outline-2 focus:outline-[#1F4E79]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain space-y-5 sm:space-y-6">
            <p className="text-[#2D4258] text-base leading-relaxed">{division.summary}</p>

            <div className="space-y-5">
              {division.subSections.map((sub) => (
                <section
                  key={sub.title}
                  className="bg-white rounded-xl border border-[#DCE6F0] p-4 sm:p-5"
                >
                  <h2 className="font-display font-bold text-base text-[#1F4E79] mb-3">
                    {sub.title}
                  </h2>
                  <ul className="space-y-2">
                    {sub.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start text-sm text-[#2D4258] leading-snug"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#1F4E79] shrink-0 mt-0.5 mr-2.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            {division.complianceNote && (
              <div className="flex items-start gap-3 rounded-xl bg-[#FEF8E7] border border-[#F4B41A]/50 p-4 text-sm text-[#3F2E05]">
                <ShieldAlert className="w-5 h-5 text-[#B47D00] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{division.complianceNote}</p>
              </div>
            )}
          </div>

          <div className="px-4 sm:px-6 py-4 border-t border-[#DCE6F0] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#C6D5E4] text-sm font-semibold text-[#2D4258] hover:bg-[#EFF4FA] focus:outline focus:outline-2 focus:outline-[#1F4E79]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const title = division.title;
                dialogRef.current?.close();
                onRequestQuoteForService(title);
              }}
              className="min-h-[44px] pressable hover-lift inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#F4B41A] hover:bg-[#E2A310] text-[#0E1D30] text-sm font-bold focus:outline focus:outline-2 focus:outline-[#1F4E79]"
            >
              <span>Request Quote for This Division</span>
              <ArrowRight className="w-4 h-4 stroke-[2.25] ml-2" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
