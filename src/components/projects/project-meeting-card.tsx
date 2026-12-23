"use client";

import { useState } from "react";
import { EnquiryDialog } from "@/components/home/enquiry-dialog";
import { ArrowUp } from "@/components/ui/button-link";

export function ProjectMeetingCard() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <div className="mt-8 rounded-2xl border border-ink/10 bg-[#f0f0f0] p-6 sm:mt-[2.777778vw] sm:rounded-[1.388889vw] sm:p-[1.666667vw]">
        <h3 className="text-xl leading-[1.3] font-bold sm:text-[1.666667vw]">
          Inspired by this space?
        </h3>
        <p className="mt-4 text-sm leading-[1.4] sm:mt-[1.111111vw] sm:text-[1.111111vw]">
          Great design begins with a simple conversation. Bring this reference to a 30-minute
          introduction with our architects.
        </p>
        <div className="mt-5 border-t border-brand/20 pt-5 sm:mt-[1.388889vw] sm:pt-[1.388889vw]">
          <button
            type="button"
            onClick={() => setDialogOpen(true)}
            className="inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-brand px-6 font-open-sans text-sm font-semibold text-paper transition-colors hover:bg-[#1c7b49] sm:h-[3.333333vw] sm:gap-[0.694444vw] sm:rounded-[0.555556vw] sm:px-[1.944444vw] sm:text-[1.111111vw] sm:[&_svg]:size-[1.666667vw]"
          >
            Schedule A Meeting
            <ArrowUp />
          </button>
        </div>
      </div>
      {dialogOpen && <EnquiryDialog open onClose={() => setDialogOpen(false)} />}
    </>
  );
}
